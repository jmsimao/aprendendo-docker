import { postgres_db } from "../../db/postgres_db.js";
import redis_db from "../../db/redis_db.js";
import { redisKey } from "../../shared/utils/function.js";
import "dotenv/config";

async function getPessoaPG(req, res, next) {
    var status = 200; var data = {};

    try {
        const sql = "select * from person where id = $1";

        const connPG = await postgres_db();
        const ret = await connPG.query(sql, [ 200 ]);
        data = ret['rows'].map((tuple) => (
            { codret: 1
                ,nome: tuple.name
                ,fone: tuple.phone
                ,email: tuple.email
                ,cidade: tuple.city
                ,companhia: tuple.company
                ,registro: tuple.registered
            }));  

        if (data.length > 0) {
            const _env = process.env; const key = redisKey(req.url);
            const connRedis = await redis_db();
            connRedis.set(key, JSON.stringify(data), { EX: _env.REDIS_EXPIRE })
                .then((onfulfilled) => {
                    console.log(`Save to redis key: ${key}, cache return: ${onfulfilled}.\n`);
                })
                .catch((onrejected) => {
                     console.error(`Error redis key: ${key}, Rejected: ${onrejected}.\n`);
                });
            console.log()
        } else {
            status = 404; data = { codret: -1, mensagem: "Registro não encontrado!" };
        };
        return res.status(status).json(data);

    } catch (error) {
        status = 500; data = { codret: -2, mensagem: error };
        console.error(error);
        return res.status(status).json(data);
    };

};

export { getPessoaPG };
