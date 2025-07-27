const path = require('path');

require('dotenv').config()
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
const projectRoot = path.resolve(__dirname, '../../');
const reportDir = path.join(projectRoot, 'allure-report')
const resultsDir = path.join(projectRoot, 'allure-results');


module.exports = {
    port,
    username,
    pswd,
    is_cron_enabled,
    cron_schedule,
    reportDir,
    resultsDir,
    projectRoot,
};