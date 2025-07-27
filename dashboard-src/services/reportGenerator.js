const { spawn } = require('child_process');
const { handleConsoleOutput } = require('./connectionsManager');
const path = require('path');
const fs = require('fs');
const { projectRoot, reportDir, resultsDir } = require('../config');


function initialiseAllureReportGenerationTask() {
    
    //this shuffle of history folders is how allure remembers previous test runs
    //No they can't do it themselves, not for free anyway.
    //their documentation is lacking. https://allurereport.org/docs/history-and-retries/#how-to-enable-history
    //for example I found the 2nd step redundant. 
    const reportHistory = path.join(reportDir, 'history');
    const resultsHistory = path.join(resultsDir, 'history');
    if (fs.existsSync(reportHistory)) {
        if (fs.existsSync(resultsHistory)) {
            fs.rmSync(resultsHistory, { recursive: true, force: true });
        }
        fs.renameSync(reportHistory, resultsHistory);
    }

    let npx_command = ['allure', 'generate', '--clean'];

    const reportGenerationTask = spawn('npx', npx_command, {
        cwd: projectRoot,
        shell: true
    });

    reportGenerationTask.stdout.on('data', (data) => handleConsoleOutput(data, 'REPORT_OUTPUT'));
    reportGenerationTask.stderr.on('data', (data) => handleConsoleOutput(data, 'REPORT_OUTPUT'));

    return reportGenerationTask;
}

module.exports = {
    initialiseAllureReportGenerationTask
}