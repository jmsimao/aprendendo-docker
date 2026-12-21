import { Router } from "express";
import { loginMongo } from "./login.mongo.controller.js";

const loginMongoRoute = Router();

loginMongoRoute
    .get("/login/mongo", loginMongo)
    ;

export default loginMongoRoute;
