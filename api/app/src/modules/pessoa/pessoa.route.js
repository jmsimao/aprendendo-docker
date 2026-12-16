import { deletePessoaId, getPessoa, getPessoaCache, getPessoaId, postPessoa } from "./pessoa.controller.js";
import { getPessoaPG, getPessoaPGCache, getPessoaPGId, postPessoaPG, deletePessoaPGId } from "./pessoa.pg.controller.js";

import { Router } from "express";

const pessoaRoute = Router();

pessoaRoute
    .get('/pessoa', getPessoaCache, getPessoa)
    .get('/pessoa/:id', getPessoaCache, getPessoaId)
    .post('/pessoa', postPessoa)
    .delete('/pessoa/:id', deletePessoaId)

    .get('/pessoapg', getPessoaPGCache, getPessoaPG)
    .get('/pessoaPG/:id', getPessoaPGCache, getPessoaPGId)
    .post('/pessoapg', postPessoaPG)
    .delete('/pessoapg/:id', deletePessoaPGId)
    ;

export default pessoaRoute;

/*
async function pessoa_route(app) {
    
    app
        .get('/pessoa', getPessoaCache, getPessoa)
        .get('/pessoa/:id', getPessoaCache, getPessoaId)
        .post('/pessoa', postPessoa)
        .delete('/pessoa/:id', deletePessoaId)

        .get('/pessoapg', getPessoaPGCache, getPessoaPG)
        .get('/pessoaPG/:id', getPessoaPGCache, getPessoaPGId)
        .post('/pessoapg', postPessoaPG)
        .delete('/pessoapg/:id', deletePessoaPGId)
        ;
   
};

export default pessoa_route;
*/