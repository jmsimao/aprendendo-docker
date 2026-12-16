import { Router } from "express";

export const rootRoute = Router()

rootRoute.get("/", (req, res, next) => {
        res.status(200).send('<p><h3>Aprendendo Docker, com MySQL, NodeJS e Apache !</h3></p><p>E redis...</p>');
});
