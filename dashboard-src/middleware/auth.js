const config = require('../config')
const expressBasicAuth = require("express-basic-auth");
module.exports = 
    expressBasicAuth({
        users: { [config.username]: config.pswd },
        challenge: true,
        unauthorizedResponse:
            "Unauthorized access. Please provide valid credentials.",
    })