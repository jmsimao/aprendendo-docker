import crypto from "crypto";
import jwt from "jsonwebtoken";
import "dotenv/config";

function redisKey(url) {
    return url.toString().substring(1).toLowerCase().replaceAll('/','_');
};

function dataHoje() {
    return new Date().toISOString().split('T')[0];
};

function encriptarSenha(valor) {
    if (valor.length == 0) return '';
    
    const algoritmo_hash = process.env.ALGORITMO_HASH;
    const hash = crypto.createHash(algoritmo_hash);
    hash.update(valor);
    return hash.digest('hex');    
};

function obterJWT(data) {
    const _secretKey = process.env.JWT_SECRET_KEY;
    const _expireIn = process.env.JWT_EXPIRES_IN;

    const token = jwt.sign(data, _secretKey, { expiresIn : _expireIn });
    return token;
};

export { redisKey, dataHoje, encriptarSenha, obterJWT };
