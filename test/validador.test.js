const { ehPar, contarCaracteres } = require('../src/validador');

describe('Testes do Módulo Validador', () => {
    test('Deve retornar true para um número par', () => {
        expect(ehPar(4)).toBe(true);
    });

    test('Deve retornar false para um número ímpar', () => {
        expect(ehPar(5)).toBe(false);
    });

    test('Deve contar a quantidade de caracteres de uma string corretamente', () => {
        expect(contarCaracteres('pipeline')).toBe(8);
    });
});