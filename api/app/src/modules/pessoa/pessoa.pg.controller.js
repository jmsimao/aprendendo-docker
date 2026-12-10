import postgres_db from "../../db/postgres_db.js";
import redis from "../../db/redis_db.js";
import { redisKey } from "../../shared/utils/function.js";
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
            redis.saveToCache(req.url, data); // Save to cache...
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
        const connRedis = await redis.redis_db();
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
            redis.saveToCache(req.url, data); // Save to cache...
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

export { getPessoaPG, getPessoaPGCache, getPessoaPGId };
