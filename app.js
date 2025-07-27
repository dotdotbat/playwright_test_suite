const config = require('./dashboard-src/config');
const logger = require('./dashboard-src/middleware/logger')
const express = require('express');
const path = require('path');
const app = express();
const moment = require("moment");
const { initializeScheduledJobs } = require('./dashboard-src/jobs/testScheduler');
const errorHandler = require('./dashboard-src/middleware/errorHandler');
const auth = require('./dashboard-src/middleware/auth');
const { close_connections_and_reset_state, addConnection, sendEventToAll } = require('./dashboard-src/services/connectionsManager');
const { areTestsRunning, last_run_time, start_test_run } = require('./dashboard-src/services/testRunner');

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
    let when = "The last test run was"
    if (areTestsRunning) {
        when = "Tests started running"
    }
    when += " " + moment(last_run_time).fromNow() + "\n\n";
    if (last_run_time == 0) {
        when = ""
    }
    res.json({
        running: areTestsRunning,
        when: when
    });
});

//routes
app.get('/run-tests', (req, res) => {
    if (!areTestsRunning) {
        close_connections_and_reset_state()
    }
    addConnection(res)
    if (!areTestsRunning) {
        start_test_run();
    }
});

app.listen(config.port, () => {
    console.log(`Server running at http://localhost:${config.port}`);
    initializeScheduledJobs();
});