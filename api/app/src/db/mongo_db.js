import mongoose from "mongoose";
import "dotenv/config";

async function mongo_db(database) {
    try {
        const uri = "mongodb://" + process.env.MONGODB_USER + ":" + process.env.MONGODB_PASSWORD + "@" + 
                            process.env.MONGODB_HOSTNAME + ":" + process.env.MONGODB_PORT + '/' + "login";
        console.log(uri);
        const connMongoose = await mongoose.connect(uri);
        

        console.log(connMongoose);
        console.log('[!] Conectado no MongoDB!');
        return connMongoose;

    } catch (error) {
        console.error('[x] Erro ao conectar no MongoDB!');
        console.error(error);
        return '';
    };
};

export { mongo_db };
