import { Router } from "express";
import { getProduto, getProdutoCache } from "./produto.controller.js";

const produtoRoute = Router();

produtoRoute
    .get('/produtoTeste', (req, res, next) => {
        return res.status(200).send('Rotas de produto!');
    })

    .get('/produto', getProdutoCache, getProduto)
    ;

export default produtoRoute;







/*
async function produto_route(app) {

    app.get('/produto', getProdutoCache, getProduto);
    
};

export default produto_route;
*/