const express = require('express');
const path = require('path');
const { spawn } = require('child_process');
const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use('/report', express.static(path.join(__dirname, 'allure-report')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.get('/run-tests', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    const sendEvent = (data) => res.write(`data: ${JSON.stringify(data)}\n\n`);
    
    // Start Playwright tests
    const tests = spawn('npx', ['playwright', 'test'], { 
        cwd: __dirname,
        shell: true  // Add shell for better command handling
    });

    // Handle test process output
    const handleTestOutput = (data) => sendEvent({type: 'TEST_OUTPUT', data: data.toString()});
    tests.stdout.on('data', handleTestOutput);
    tests.stderr.on('data', handleTestOutput);

    tests.on('close', (code) => { //After tests completed
        sendEvent({type: 'TEST_COMPLETE', code: code});
        
        // Allure report
        const allure = spawn('npx', ['allure', 'generate', 'allure-results', '--clean', '-o', 'allure-report'], {
            cwd: __dirname,
            shell: true
        });

        // Handle Allure output
        const handleAllureOutput = (data) => sendEvent({type: 'ALLURE_OUTPUT', data: data.toString()});
        allure.stdout.on('data', handleAllureOutput);
        allure.stderr.on('data', handleAllureOutput);

        allure.on('close', (code) => {
            sendEvent({type: 'ALLURE_COMPLETE', code: code});
            res.end();
        });
    });

    req.on('close', () => {
        tests.kill();
    });
});


app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});