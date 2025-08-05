import { resolve, join, dirname } from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
dotenv.config()
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const port = 3000;
let username = process.env.QA_DASHBOARD_USERNAME
let pswd = process.env.QA_DASHBOARD_PASSWORD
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
const is_cron_enabled = Boolean(Number(process.env.CRON_ENABLED));
const cron_schedule = process.env.CRON_SCHEDULE;
const projectRoot = resolve(__dirname, '../../');
const reportDir = join(projectRoot, 'allure-report')
const resultsDir = join(projectRoot, 'allure-results');


export {
    port,
    username,
    pswd,
    is_cron_enabled,
    cron_schedule,
    reportDir,
    resultsDir,
    projectRoot,
};