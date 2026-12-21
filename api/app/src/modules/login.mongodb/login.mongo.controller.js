//import { mongo_db } from "../../db/mongo_db";
import { mongo_db } from "../../db/mongo_db.js";

async function loginMongo(req, res, next) {

    const connMongoose = await mongo_db();

    return res.send('Login MongoDB!');
};

export { loginMongo };
