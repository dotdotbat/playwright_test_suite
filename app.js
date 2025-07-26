const config = require('./dashboard-src/config');
const logger = require('./dashboard-src/middleware/logger')
const express = require('express');
const path = require('path');
const { spawn } = require('child_process');
const app = express();
const moment = require("moment");
const fs = require('fs');
const { initializeScheduledJobs } = require('./dashboard-src/jobs/testScheduler');
const errorHandler = require('./dashboard-src/middleware/errorHandler');
const auth = require('./dashboard-src/middleware/auth');
const { close_connections_and_reset_state, addConnection, sendEventToAll } = require('./dashboard-src/services/connectionsManager');

app.use(errorHandler);
app.use(logger)
app.use(auth);

//display dashboard (home page)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

//display allure report
app.use('/report', express.static(path.join(__dirname, config.reportDir)));

//state
let areTestsRunning = false;
exports.areTestsRunning = areTestsRunning;
let last_run_time = 0;

//get tests route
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


//util funciton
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
exports.start_test_run = start_test_run;

//routes
app.get('/run-tests', (req, res) => {
    if (!areTestsRunning) {
        close_connections_and_reset_state()
    }
    addConnection(res)
    if (!areTestsRunning) {
        start_test_run();
    }
});

app.listen(config.port, () => {
    console.log(`Server running at http://localhost:${config.port}`);
    initializeScheduledJobs();
});