import { spawn } from 'child_process';
import { sendEventToAll, close_connections_and_reset_state, handleConsoleOutput } from './connectionsManager.js';
import { projectRoot } from '../config/index.js';
import moment from 'moment';
import {initialiseAllureReportGenerationTask} from './reportGenerator.js'
let areTestsRunning = false;
let last_run_time = 0;


function start_test_run() {
    if (areTestsRunning) {
        console.log('tests are already running, will not start them again')
        return;
    }

    areTestsRunning = true;
    last_run_time = Date.now()
    console.log("starting tests")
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
            areTestsRunning = false;
            last_run_time = Date.now()
            close_connections_and_reset_state();
        });
    });
}

function howLongAgoLastTestRun() {
    let when = "The last test run was"
    if (areTestsRunning) {
        when = "Tests started running"
    }
    when += " " + moment(last_run_time).fromNow();
    if (last_run_time == 0) {
        when = "Since the last node runtime restart, no tests were run yet, so they should start automatically now"
    }
    return when;
}

function areTestsRunningNow() {
    return areTestsRunning
}

export {
    areTestsRunningNow,
    start_test_run,
    howLongAgoLastTestRun,
};