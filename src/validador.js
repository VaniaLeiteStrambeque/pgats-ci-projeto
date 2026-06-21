function ehPar(numero) {
    if (typeof numero !== 'number') throw new Error('Apenas números são aceitos');
    return numero % 2 === 0;
}

function contarCaracteres(texto) {
    if (typeof texto !== 'string') return 0;
    return texto.length;
}

module.exports = { ehPar, contarCaracteres };