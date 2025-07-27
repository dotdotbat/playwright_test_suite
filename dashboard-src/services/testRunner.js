const { spawn } = require('child_process');
const { sendEventToAll, close_connections_and_reset_state, handleConsoleOutput } = require('./connectionsManager');
const path = require('path');
const fs = require('fs');
const { projectRoot, reportDir, resultsDir } = require('../config');

let areTestsRunning = false;
let last_run_time = 0;


function start_test_run() {
    if (areTestsRunning) {
        return; // no need to start them again
    }

    areTestsRunning = true;
    last_run_time = Date.now()

    const testsRunTask = spawn('npx', ['playwright', 'test'], {
        cwd: projectRoot,
        shell: true
    });

    testsRunTask.stdout.on('data', (data) => handleConsoleOutput(data, 'TEST_OUTPUT'));
    testsRunTask.stderr.on('data', (data) => handleConsoleOutput(data, 'TEST_OUTPUT'));


    testsRunTask.on('close', (code) => {
        sendEventToAll({ type: 'TEST_COMPLETE', code: code });
        //tests completed, so we can start generating the report
        const reportGenerationTask = initialiseAllureReportGenerationTask();
        reportGenerationTask.on('close', (code) => {
            sendEventToAll({ type: 'REPORT_COMPLETE', code: code });
            close_connections_and_reset_state();
        });
    });

}

module.exports = {
    areTestsRunning,
    last_run_time,
    start_test_run,
};