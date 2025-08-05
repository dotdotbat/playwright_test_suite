
import { is_cron_enabled, cron_schedule } from '../config/index.js';
import { schedule } from '../../node_modules/node-cron/dist/cjs/node-cron.js';
import { areTestsRunningNow, start_test_run } from '../services/testRunner.js';


function initializeScheduledJobs() {
    if (is_cron_enabled) {
        schedule(cron_schedule, () => {
            console.log("Cron job triggred");
            if (!areTestsRunningNow) {
                start_test_run();
            }
        });
    }
}

export {initializeScheduledJobs}

