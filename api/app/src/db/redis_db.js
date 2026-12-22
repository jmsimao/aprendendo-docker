import { createClient } from "redis";
import { redisKey } from "../shared/utils/function.js";
import "dotenv/config";

async function redis_db() {

    const _env = process.env;

    const connRedis = await createClient({
        url: _env.REDIS_URL
    })
    .on('error', (err) => {
        console.error('\n[x] ', _env.REDIS_MENS_CONEXAO_ERRO);
        console.error(err);
        return null;
    })
    .connect()
    ;
    
    console.log('\n[!]', _env.REDIS_MENS_CONEXAO_OK);
    return connRedis;

    /*
    await connRedis.connect();
    if (connRedis.isOpen) {
        console.log(_env.REDIS_MENS_CONEXAO_OK);
        return connRedis;
    } else {
        console.log(_env.REDIS_MENS_CONEXAO_ERRO);
        return null;
    };
    */
};

async function saveToCache(url, data) {
    try {
        const _env = process.env; const _redisKey = redisKey(url);
        
        const connRedis = await redis_db();
        connRedis.set(_redisKey, JSON.stringify(data), { EX: _env.REDIS_EXPIRE })
            .then((onfulfilled) => {
                console.log(`>>> Save to redis key: "${_redisKey}", cache return: ${onfulfilled}.`);
            })
            .catch((onrejected) => {
                console.error(`>>> Error redis key: "${_redisKey}", Rejected: ${onrejected}.`);
            });
            return true;

    } catch (error) {
        console.error('[x] saveToCache error!', error);
        return false;
    };
};

export default { redis_db, saveToCache};
