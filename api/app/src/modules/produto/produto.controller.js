import mySQL_db from "../../db/mysql_db.js";
import redisDB from "../../db/redis_db.js";
import { redisKey } from "../../shared/utils/function.js";

async function getProduto(req, res, next) {
    var status = 200; var data = {};
    
    const sql = "select * from products p order by p.name;";

    try {
        const connMySQL = await mySQL_db();

        connMySQL.getConnection((err) => {
            if (!err) {
                console.time('getDB');  
                connMySQL.query(sql, async (err, result, fields) => {
                    console.timeEnd('getDB');

                    if (!err) {    
                        console.log('Get data from db...')
                        data = { codret: 1, 
                                 rows: result.map((tuple) => (
                                    {
                                        id: tuple.id,
                                        produto: tuple.name,
                                        valor: tuple.price,
                                        ativo: true
                                    })
                                    )
                                };

                        // Redis Cache...
                        const _redisKey = redisKey(req.url);    
                        await redisDB.saveToCache(_redisKey, data);    

                    } else {
                        status = 500; data = { codret: -1, mensagem: err};
                    };

                    connMySQL.end();
                    return res.status(status).json(data);
                });
            } else {
                connMySQL.end();
                
                status = 500; data = { codret: -2, mensagem: err['errors'] };
                console.error(data);
                return res.status(status).json(data);
            };
        });

    } catch (error) {
        status = 500; data = { codret: -3, mensagem: error };
        console.error("[x] Erro no BD MySQL!\n", error)
        return res.status(status).json(data);
    };
};

async function getProdutoCache(req, res, next) {
    var status = 200; const _key = redisKey(req.url);
 
    const connRedis = await redisDB.redis_db();
    
    console.time('getCache');
    const data = await connRedis.get(_key);
    console.timeEnd('getCache');
    
    if (data) {
        console.log('Get data from cache...')
        return res.status(status).json(JSON.parse(data));
    } else {
        return next();
    };
};

export { getProduto, getProdutoCache };