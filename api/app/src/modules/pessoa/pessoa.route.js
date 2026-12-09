import { deletePessoaId, getPessoa, getPessoaCache, getPessoaId, getPessoaIdCache, postPessoa } from "./pessoa.controller.js";
import { getPessoaPG } from "./pessoa.pg.controller.js";

async function pessoa_route(app) {
    
    app
        .get('/pessoa', getPessoaCache, getPessoa)
        .get('/pessoa/:id', getPessoaIdCache, getPessoaId)
        .post('/pessoa', postPessoa)
        .delete('/pessoa/:id', deletePessoaId)

        .get('/pessoapg', getPessoaPG)
       
        ;
   
};

export default pessoa_route;