import { Router } from "express";
import { createLogin } from "./login.controller.js";

const loginRoute = Router();

loginRoute
    .get('/loginAll', (req, res, next) => {
        return res.send('Login all!');
    })

    .post("/createLogin", createLogin)


    ;

export default loginRoute;
