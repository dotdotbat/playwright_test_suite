require('dotenv').config()
const express = require("express");
const basicAuth = require("express-basic-auth");
const app = express();

username = process.env.QA_DASHBOARD_USERNAME
pswd = process.env.QA_DASHBOARD_PASSWORD 

app.use(
    basicAuth({
        users: {[username]:pswd},
        challenge: true,
        unauthorizedResponse:
            "Unauthorized access. Please provide valid credentials.",
    })
);
console.log({[username]:pswd})

app.get("/", (req, res) => {
    res.send("This is the main page");
});

app.get("/secure-data", (req, res) => {
    res.send("This is secure data that requires valid credentials.");
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});