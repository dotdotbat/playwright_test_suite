const express = require("express");
const basicAuth = require("express-basic-auth");
const app = express();

app.use(
    basicAuth({
        users: { username: "sword" },
        challenge: true,
        unauthorizedResponse:
            "Unauthorized access. Please provide valid credentials.",
    })
);

app.get("/", (req, res) => {
    res.send("This is secure data that requires valid credentials.");
});

app.get("/route", (req, res) => {
    res.send("This is secure data stored in the /route route that requires valid credentials.");
});

const port = 3000;
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
