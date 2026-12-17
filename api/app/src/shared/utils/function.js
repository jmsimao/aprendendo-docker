import crypto from "crypto";

function redisKey(url) {
    return url.toString().substring(1).replace('/','_');
};

function dataHoje() {
    return new Date().toISOString().split('T')[0];
};

function encriptarSenha(valor) {
    const hash = crypto.createHash('sha256');
    if (valor.length > 0) {
        hash.update(valor);
        return hash.digest('hex');
    }
    return '';
};

export { redisKey, dataHoje, encriptarSenha };





