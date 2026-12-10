import { deletePessoaId, getPessoa, getPessoaCache, getPessoaId, getPessoaIdCache, postPessoa } from "./pessoa.controller.js";
import { getPessoaPG, getPessoaPGCache, getPessoaPGId } from "./pessoa.pg.controller.js";

async function pessoa_route(app) {
    
    app
        .get('/pessoa', getPessoaCache, getPessoa)
        .get('/pessoa/:id', getPessoaCache, getPessoaId)
        .post('/pessoa', postPessoa)
        .delete('/pessoa/:id', deletePessoaId)

        .get('/pessoapg', getPessoaPGCache, getPessoaPG)
        .get('/pessoaPG/:id', getPessoaPGCache, getPessoaPGId)
        ;
   
};

export default pessoa_route;