import { spawn } from 'child_process';
import { handleConsoleOutput } from './connectionsManager.js';
import { join } from 'path';
import { existsSync, rmSync, renameSync } from 'fs';
import { projectRoot, reportDir, resultsDir } from '../config/index.js';


function initialiseAllureReportGenerationTask() {
    
    //this shuffle of history folders is how allure remembers previous test runs
    //No they can't do it themselves, not for free anyway.
    //their documentation is lacking. https://allurereport.org/docs/history-and-retries/#how-to-enable-history
    //for example I found the 2nd step redundant. 
    const reportHistory = join(reportDir, 'history');
    const resultsHistory = join(resultsDir, 'history');
    if (existsSync(reportHistory)) {
        if (existsSync(resultsHistory)) {
            rmSync(resultsHistory, { recursive: true, force: true });
        }
        renameSync(reportHistory, resultsHistory);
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

export {
    initialiseAllureReportGenerationTask
}