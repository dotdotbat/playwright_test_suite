require('dotenv').config()
const express = require('express');
const path = require('path');
const { spawn } = require('child_process');
const app = express();
const port = 3000;
const basicAuth = require("express-basic-auth");
const cron = require('node-cron');
const moment = require("moment");
const fs = require('fs');

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    console.log('Headers:', req.headers);
    next();
});

// Add explicit error handling middleware
app.use((err, req, res, next) => {
    console.error('Error:', err.stack);
    res.status(500).send('This is not the expected behavior. Please notify the QA engineer (Daniel).');
});

let hitCount = 0;

app.get('/callback', (req, res) => {
    hitCount++;
    console.log(`Callback URL hit count: ${hitCount}`);
    res.send(`Callback hit count: ${hitCount}`);
});

username = process.env.QA_DASHBOARD_USERNAME
pswd = process.env.QA_DASHBOARD_PASSWORD

if (!username) {
    console.error(`No credentials are in .env file. 
        Please create a .env file at the root of the project
        and set QA_DASHBOARD_USERNAME and QA_DASHBOARD_PASSWORD
        for example:
        QA_DASHBOARD_USERNAME="user"
        QA_DASHBOARD_PASSWORD="pass"

        setting credentials to the example above
        `);
    username = "user";
    pswd = "pass";
}
app.use(
    basicAuth({
        users: { [username]: pswd },
        challenge: true,
        unauthorizedResponse:
            "Unauthorized access. Please provide valid credentials.",
    })
);

let reportDir = 'allure-report'
app.use('/report', express.static(path.join(__dirname, reportDir)));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});


let connections = [];
let outputHistory = [];
let areTestsRunning = false;
let last_run_time = 0;


app.get('/tests-status', (req, res) => {
    let when = "The last test run was"
    if (areTestsRunning) {
        when = "Tests started running"
    }
    when += " " + moment(last_run_time).fromNow() + "\n\n";
    if (last_run_time == 0) {
        when = ""
    }
    res.json({
        running: areTestsRunning,
        when: when
    });
});

function sendEventToAll(data) {
    const eventData = `data: ${JSON.stringify(data)}\n\n`;
    outputHistory.push(data);
    connections.forEach(connection => {
        try {
            connection.write(eventData);
        } catch (error) {
            console.error('Error writing to connection:', error)
            console.log("Destroying the connection:", connection)
            connection.destroy()
        }
    });
}

function addConnection(res) {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    outputHistory.forEach(data => {
        res.write(`data: ${JSON.stringify(data)}\n\n`);
    });
    connections.push(res);
    res.on('close', () => {
        const index = connections.indexOf(res);
        if (index !== -1) connections.splice(index, 1);
    });
}

function close_connections_and_reset_state() {
    connections.forEach(connection => connection.end());
    connections = [];
    outputHistory = [];
    areTestsRunning = false;
}


function start_test_run() {
    if (areTestsRunning) {
        return; // no need to start them again
    }

    areTestsRunning = true;
    last_run_time = Date.now()

    const testsRunTask = spawn('npx', ['playwright', 'test'], {
        cwd: __dirname,
        shell: true
    });

    const handleOutput = (data, type) => sendEventToAll({
        type: type,
        data: data.toString()
    });

    testsRunTask.stdout.on('data', (data) => handleOutput(data, 'TEST_OUTPUT'));
    testsRunTask.stderr.on('data', (data) => handleOutput(data, 'TEST_OUTPUT'));


    testsRunTask.on('close', (code) => {
        sendEventToAll({ type: 'TEST_COMPLETE', code: code });
        //tests completed, so we can start generating the report
        const reportDir = path.join(__dirname, 'allure-report');
        const resultsDir = path.join(__dirname, 'allure-results');
        const reportHistory = path.join(reportDir, 'history');
        const resultsHistory = path.join(resultsDir, 'history');
        if (fs.existsSync(reportHistory)) {
            if (fs.existsSync(resultsHistory)) {
                fs.rmSync(resultsHistory, { recursive: true, force: true });
            }
            fs.renameSync(reportHistory, resultsHistory);
        }

        let npx_command = ['allure', 'generate', '--clean']

        const reportGenerationTask = spawn('npx', npx_command, {
            cwd: __dirname,
            shell: true
        });

        reportGenerationTask.stdout.on('data', (data) => handleOutput(data, 'REPORT_OUTPUT'));
        reportGenerationTask.stderr.on('data', (data) => handleOutput(data, 'REPORT_OUTPUT'));

        reportGenerationTask.on('close', (code) => {
            sendEventToAll({ type: 'REPORT_COMPLETE', code: code });
            close_connections_and_reset_state();
        });
    });

}

app.get('/run-tests', (req, res) => {
    if (!areTestsRunning) {
        close_connections_and_reset_state()
    }
    addConnection(res)
    if (!areTestsRunning) {
        start_test_run();
    }
});

if (Boolean(Number(process.env.CRON_ENABLED))) {
    const SCHEDULE = process.env.CRON_SCHEDULE
    cron.schedule(SCHEDULE, () => {
        console.log("Cron job triggred")
        if (!areTestsRunning) {
            start_test_run();
        }
    })
}

// const HOST = '127.0.0.1';

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});