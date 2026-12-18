import { Router } from "express";
import { createLogin, login } from "./login.controller.js";

const loginRoute = Router();

loginRoute
    .get('/loginAll', (req, res, next) => {
        return res.send('Login all!');
    })

    .post("/createLogin", createLogin)
    .get('/login', login, (req, res, next) => {
        res.send('id: ' + req.params.id + '\njwt: ' + req.params.jwt);
    })
    ;

export default loginRoute;
