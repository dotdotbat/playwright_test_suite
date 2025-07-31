const config = require('./dashboard-src/config');
const logger = require('./dashboard-src/middleware/logger')
const express = require('express');
const path = require('path');
const app = express();
const { initializeScheduledJobs } = require('./dashboard-src/jobs/testScheduler');
const errorHandler = require('./dashboard-src/middleware/errorHandler');
const auth = require('./dashboard-src/middleware/auth');
const { close_connections_and_reset_state, addConnection } = require('./dashboard-src/services/connectionsManager');
const { start_test_run, howLongAgoLastTestRun, areTestsRunningNow } = require('./dashboard-src/services/testRunner');

app.use(errorHandler);
app.use(logger)
app.use(auth);

//display dashboard (home page)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

//display allure report
app.use('/report', express.static(config.reportDir));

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

app.listen(config.port, () => {
    console.log(`Server running at http://localhost:${config.port}`);
    initializeScheduledJobs();
});