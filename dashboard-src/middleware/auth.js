import { username, pswd } from '../config/index.js';
import expressBasicAuth from "express-basic-auth";
export default 
    expressBasicAuth({
        users: { [username]: pswd },
        challenge: true,
        unauthorizedResponse:
            "Unauthorized access. Please provide valid credentials.",
    })