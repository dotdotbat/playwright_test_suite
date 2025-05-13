const express = require('express');
const path = require('path');
const { spawn } = require('child_process');
const app = express();
const port = 3000;

app.use('/report', express.static(path.join(__dirname, 'allure-report')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/run-tests', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);
    
    const tests_run_task = spawn('npx', ['playwright', 'test'], { 
        cwd: __dirname,
        shell: true
    });

    const handleTestOutput = (data) => sendEvent({type: 'TEST_OUTPUT', data: data.toString()});
    tests_run_task.stdout.on('data', handleTestOutput);
    tests_run_task.stderr.on('data', handleTestOutput);

    tests_run_task.on('close', (code) => {
        sendEvent({type: 'TEST_COMPLETE', code: code});
        
        //tests completed, so we can start generating the report
        const report_generation_task = spawn('npx', ['allure', 'generate', 'allure-results', '--clean', '-o', 'allure-report'], {
            cwd: __dirname,
            shell: true
        });

        const handleAllureOutput = (data) => sendEvent({type: 'ALLURE_OUTPUT', data: data.toString()});
        report_generation_task.stdout.on('data', handleAllureOutput);
        report_generation_task.stderr.on('data', handleAllureOutput);

        report_generation_task.on('close', (code) => {
            sendEvent({type: 'ALLURE_COMPLETE', code: code});
            res.end();
        });
    });

    req.on('close', () => {
        tests_run_task.kill();
    });
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});