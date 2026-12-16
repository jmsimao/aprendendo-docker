import postgres_db from "../../db/postgres_db.js";
import redisDB from "../../db/redis_db.js";
import { redisKey, dataHoje } from "../../shared/utils/function.js";
import "dotenv/config";

async function getPessoaPG(req, res, next) {
    var status = 200; var data = {};

    try {
        const sql = "select * from person p order by p.name;";

        const connPG = await postgres_db();
        console.time('getDB');
        const ret = await connPG.query(sql);
        console.timeEnd('getDB');
        console.log("get data from db...");

        data = retData(ret['rows']);
        
        if (data.length > 0) {
            redisDB.saveToCache(req.url, data); // Save to cache...
        } else {
            status = 404; data = { codret: -1, mensagem: "Registro não encontrado!" };
        };
        return res.status(status).json(data);

    } catch (error) {
        console.timeEnd('getDB');
        status = 500; data = { codret: -2, mensagem: error };
        console.error(error);
        return res.status(status).json(data);
    };
};

async function getPessoaPGCache(req, res, next) {
    var status = 200; var data = {};

    try {
        const _key = redisKey(req.url);
        const connRedis = await redisDB.redis_db();
        console.time('getCache');
        data = await connRedis.get(_key);
        console.timeEnd('getCache');
        if (data) {
            console.log("get data from cache...");
            res.status(status).json(JSON.parse(data));
        } else {
            next();
        };

    } catch (error) {
        console.error('[x] ', error);
        next();
    };
};

async function getPessoaPGId(req, res, next) {
    var status = 200; var data = {};

    try {
        const sql = "select * from person p where p.id = $1::int;";
        const { id } = req.params;
        
        const connPG = await postgres_db();
        console.time('getDB');
        const ret = await connPG.query(sql, [ id ]);
        console.timeEnd('getDB');
        console.log("get data from db...");

        data = retData(ret['rows']);
        
        if (data.length > 0) {
            redisDB.saveToCache(req.url, data); // Save to cache...
        } else {
            status = 404; data = { codret: -1, mensagem: "Registro não encontrado!" };
        };
        return res.status(status).json(data);

    } catch (error) {
        console.timeEnd('getDB');
        status = 500; data = { codret: -2, mensagem: error };
        console.error(error);
        return res.status(status).json(data);
    };
};

async function postPessoaPG(req, res, next) {
    var status = 200; var data = {};

    try {
        const registered = dataHoje();
        const dml = "insert into person(name, phone, email, city, company, registered) values ($1,$2,$3,$4,$5,$6) " + 
                        "returning id, name, phone, email;";
        const { nome, fone, email, cidade, companhia } = req.body;
        
        const connPG = await postgres_db()
        connPG.query(dml, [ nome, fone, email, cidade, companhia, registered ], async (error, result) => {
            if (! error) {
                data = { codret: 1, mensagem: "Ok", 
                            data: result['rows'].map((tuple) => ({ 
                                    id: tuple.id,
                                    nome: tuple.name,
                                    email: tuple.email,
                                    fone: tuple.phone })) 
                        };
                console.log(result['rows']);

                const key = redisKey(req.url);
                const connRedis = await redisDB.redis_db();
                const dataCache = await connRedis.get(key);
                if (dataCache) {
                    //console.log(dataCache);
                    console.log(`[!] Cache "${key}" eliminado.`);
                    connRedis.del(key);
                };

                return res.status(status).json(data);
            } else {
                status = 500; data = { codret: -1, mensagem: error };
                console.error(error);
                return res.status(status).json(data);
            };
        });       

    } catch (error) {
        status = 500; data = { codret: -2, mensagem: error};
        console.error(error);
        return res.status(status).json(data);
    };
};

async function deletePessoaPGId(req, res, next) {
    var status = 200; var data = {};

    try {
        const sql = "select p.id from person p where p.id = $1;"
        const _id = req.params.id;

        const connPG = await postgres_db();
        connPG.query(sql, [ _id ], async (error, result, fields) => {
            if (error)  {
                status = 500; data = { codret: -3, mensagem: error };
                console.error(error);
                return res.status(status).json(data);
            };
            if (result['rowCount'] > 0) {
                const dml = "delete from person p where p.id = $1 returning id, name;";

                connPG.query(dml, [ _id ], (error, result) => {
                    console.log(result['rows']);
                    res.status(status).json({ codret: 1
                                            , mensagem: 'Ok'
                                            , data: result['rows'].map((tuple) => ({id: tuple.id
                                                                                    ,nome: tuple.name
                                                                                   }))});        
                });
            } else {
                status = 404; data = { codret: -1, mensagem: "Não localizado!" };
                return res.status(status).json(data);
            };
        });
    } catch (error) {
        status = 500; data = { codret: -2, mensagem: error};
        console.error(error);
        return res.status(status).json(data);
    };
};

// Local Function...
function retData(data) {
    return data.map((tuple) => ({
                codret: 1
                ,id: tuple.id
                ,nome: tuple.name
                ,fone: tuple.phone
                ,email: tuple.email
                ,cidade: tuple.city
                ,companhia: tuple.company
                ,registro: tuple.registered
            }));  
};

export { getPessoaPG, getPessoaPGCache, getPessoaPGId, postPessoaPG, deletePessoaPGId };
