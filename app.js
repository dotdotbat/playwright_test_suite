import { reportDir, port, projectRoot } from './dashboard-src/config/index.js';
import logger from './dashboard-src/middleware/logger.js';
import express from 'express';
import { join } from 'path';
const app = express();
import { initializeScheduledJobs } from './dashboard-src/jobs/testScheduler.js';
import errorHandler from './dashboard-src/middleware/errorHandler.js';
import auth from './dashboard-src/middleware/auth.js';
import { close_connections_and_reset_state, addConnection } from './dashboard-src/services/connectionsManager.js';
import { start_test_run, howLongAgoLastTestRun, areTestsRunningNow } from './dashboard-src/services/testRunner.js';

app.use(errorHandler);
app.use(logger)
app.use(auth);

//display dashboard (home page)
app.get('/', (req, res) => {
    res.sendFile(join(projectRoot, 'views', 'index.html'));
});

//display allure report
app.use('/report', express.static(reportDir));

//get tests route
app.get('/tests-status', (req, res) => {
    res.json({
        running: areTestsRunningNow(),
        when: howLongAgoLastTestRun()
    });
});

//routes
app.get('/run-tests', (req, res) => {
    if (!areTestsRunningNow()) {
        close_connections_and_reset_state()
    }
    addConnection(res)
    if (!areTestsRunningNow()) {
        start_test_run();
    }
});


//zabbix route
app.get('/zabbix', (req, res) => {
  res.redirect('http://v2202505271859338500.powersrv.de:8080');
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
    initializeScheduledJobs();
});