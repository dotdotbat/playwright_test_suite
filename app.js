require('dotenv').config()
const express = require('express');
const path = require('path');
const { spawn } = require('child_process');
const app = express();
const port = 3000;
const allure = require('allure-commandline')
const basicAuth = require("express-basic-auth");

username = process.env.QA_DASHBOARD_USERNAME
pswd = process.env.QA_DASHBOARD_PASSWORD 

app.use(
    basicAuth({
        users: {[username]:pswd},
        challenge: true,
        unauthorizedResponse:
            "Unauthorized access. Please provide valid credentials.",
    })
);
console.log({[username]:pswd})

app.use('/report', express.static(path.join(__dirname, 'allure-report')));


app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

areTestsRunning = false

app.get('/tests-status', (req, res)=> {
    res.json({running:areTestsRunning});
});

app.get('/run-tests', (req, res) => {
    if (areTestsRunning){
        res.json({type: 'ERROR', data:"TESTS ARE ALREADY RUNNING \n Please wait a bit and refresh the page."})
        res.end()
        return
    }
    areTestsRunning = true
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    const sendEvent = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);
    
    const testsRunTask = spawn('npx', ['playwright', 'test'], { 
        cwd: __dirname,
        shell: true
    });

    const handleTestOutput = (data) => sendEvent({type: 'TEST_OUTPUT', data: data.toString()});
    testsRunTask.stdout.on('data', handleTestOutput);
    testsRunTask.stderr.on('data', handleTestOutput);

    testsRunTask.on('close', (code) => {
        sendEvent({type: 'TEST_COMPLETE', code: code});
        
        //tests completed, so we can start generating the report
        const reportGenerationTask = spawn('npx', ['allure', 'generate', 'allure-results', '--clean', '-o', 'allure-report'], {
            cwd: __dirname,
            shell: true
        });

        const handleAllureOutput = (data) => sendEvent({type: 'ALLURE_OUTPUT', data: data.toString()});
        reportGenerationTask.stdout.on('data', handleAllureOutput);
        reportGenerationTask.stderr.on('data', handleAllureOutput);

        reportGenerationTask.on('close', (code) => {
            sendEvent({type: 'ALLURE_COMPLETE', code: code});
            areTestsRunning = false //yes, report generation is part of the test run as far as the front end is concerned
            res.end();
        });
    });

    req.on('close', () => {
        // areTestsRunning = false
        // testsRunTask.kill();
        //what if we try not killing the terminal? Would the report be generated and the areTestsRunning flag set to false?
        //yes, but without refreshing the page you don't know how much is left to wait. 
    });
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});