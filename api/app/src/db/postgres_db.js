import { Pool } from "pg";
import "dotenv/config";

async function postgres_db() {

    try {
        const _env = process.env;
    
        const connPG = new Pool({
            hostname: _env.POSTGRES_HOSTNAME
            ,port: _env.POSTGRES_PORT
            ,database: _env.POSTGRES_DATABASE
            ,user: _env.POSTGRES_USER
            ,password: _env.POSTGRES_PASSWORD
        });
            
        //console.log(connPG);
        return connPG;

    } catch (error) {
        console.error('[x] ', error);
        return null;
    };
};

export default postgres_db;



