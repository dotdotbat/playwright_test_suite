
const config = require('../config');
const cron = require('../../node_modules/node-cron/dist/cjs/node-cron');
const { areTestsRunning, start_test_run } = require('../services/testRunner');


function initializeScheduledJobs() {
    if (config.is_cron_enabled) {
        cron.schedule(config.cron_schedule, () => {
            console.log("Cron job triggred");
            if (!areTestsRunning) {
                start_test_run();
            }
        });
    }
}

module.exports = {initializeScheduledJobs}

