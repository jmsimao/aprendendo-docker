import mysql from "mysql2";
import "dotenv/config";

async function mySQL_db() {

    const _env = process.env;

    try {
        const connMySQL = mysql.createPool({
                                host: _env.MYSQL_HOST
                                ,port : _env.MYSQL_PORT
                                ,database: _env.MYSQL_DATABASE
                                ,user: _env.MYSQL_USER
                                ,password: _env.MYSQL_PASSWORD
        });

        console.log('[!]', _env.MYSQL_MENS_CONEXAO_OK);
        
        return connMySQL;

    } catch (error) {
        console.error('[x] Erro ao conectar no MySQL.');
        console.error(error);
        return null;
    };
};

export default mySQL_db;
