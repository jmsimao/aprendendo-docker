import postgres_db from "../../db/postgres_db.js";
import { v7 as uuidv7 } from "uuid";
import { encriptarSenha } from "../../shared/utils/function.js";
import "dotenv/config";
import { obterJWT } from "../../shared/utils/function.js";

async function createLogin(req, res, next) {
    var status = 200; var data = {};

    try {
        // throw "erro";
        const { nome, email, senha } = req.body;
        // Validações...
        var checkField = validarCampos('nome',nome); if (!checkField[0]) throw checkField[1];
        checkField = validarCampos('email',email); if (!checkField[0]) throw checkField[1];
        checkField = validarCampos('senha',senha); if (!checkField[0]) throw checkField[1];
        
        const connPG = await postgres_db()

        const dml = "insert into login(id, nome, email, senha) values ($1,$2,$3,$4) returning id, nome, email;";
        connPG.query(dml, [ uuidv7(), nome, email, encriptarSenha(senha) ], (error,  result, fields) => {
            if (error) {
                status = 500; data = { codret: -1, mensagem: error };
            } else {
                //console.log(result['rows']);
                data = { codret: 1, mensagem: "Login criado!", dados: result['rows'] };
            };
            return res.status(status).json(data);
        });

    } catch (error) {
        status = 500; data = { codret: -2, mensagem: error };
        console.error(data);
        return res.status(status).json(data);
    };

};

async function login(req, res, next) {
    var status = 200; var data = {}; var tuple = [];
    
    try {
        const { email, senha } = req.body;
        var checkField = validarCampos('email',email); if (!checkField[0]) throw checkField[1];
        checkField = validarCampos('senha',senha); if (!checkField[0]) throw checkField[1];

        const connPG = await postgres_db();

        const sql = "select l.* from login l where l.email = $1 and l.ativo = 'S';"
        connPG.query(sql, [ email ], (error, result, fields) => {
            if (error) {
                status = 500; data = { codret: -1, mensagem: error };
                return res.status(status).json(data);
            };
            if (result['rows'].length == 0) {
                status = 404; data = { codret: -1, mensagem: "Login não localizado!" };
                return res.status(status).json(data);
            };

            // Validar a senha.
            const senhaBD = result['rows'][0]['senha'].toString();
            const senhaEnc = encriptarSenha(senha).toString();
            if (senhaBD !== senhaEnc) {
                status = 403; data = { codret: -1, mensagem: "Login não autorizado!" };
                return res.status(status).json(data);
            };

            // JWT.
            const _jwt = obterJWT({
                id: result['rows'][0]['id'],
                nome: result['rows'][0]['nome'],
                email: result['rows'][0]['email'],
                });

            const dml = "update login set jwt = $1 where id = $2 returning jwt;";
            connPG.query(dml, [ _jwt, result['rows'][0]['id'] ], (error, resultj, fieldsj) => {
                if (! error) {
                    //console.log(`[!] Token gerado e atualizado!\nToken: ${resultj['rows'][0]['jwt']}`); 
                };
            });

            req.params.id = result['rows'][0]['id'];
            req.params.jwt = _jwt;
            next();
            //return res.status(status).json({ mensagem: "Login aceito" });           
        });

    } catch (error) {
        status = 500; data = { codret: -2, mensagem: error };
        console.error(data);
        return res.status(status).json(data);
    };
};

function validarCampos(campo, valor) {
    if (campo == 'nome') {
        if (valor.length <= 3 || valor.length > 30) return [false, 'Tamanho do campo nome inválido!']; 
        var rgnome = /\W/;
        if (rgnome.test(valor)) return [false, 'Composição do nome inválido!'];
    };
    if (campo == 'senha') {
        if (valor.length <= 4 || valor.length > 80) return [false, 'Tamanho do campo senha inválido!'];
        var rgsenha = /\s/;
        if (rgsenha.test(valor)) return [false, "Caractere inválido na senha!"];  
    };
    if (campo == 'email') {
        if (valor.length <= 3 || valor.length > 60) return [false, 'Tamanho do e-mail inválido!'];
        var rgemail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
        if (!rgemail.test(valor)) return [false, 'E-mail inválido!'];
    };
    return [true, ''];
};

export { createLogin, login };
