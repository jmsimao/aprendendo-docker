
function redisKey(url) {
    return url.toString().substring(1).replace('/','_');
};

function dataHoje() {
    return new Date().toISOString().split('T')[0];
};

export { redisKey, dataHoje };





