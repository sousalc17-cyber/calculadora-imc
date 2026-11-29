const test = require('node:test');
const assert = require('node:assert');
const Imc = require('../imc.js');

test('calcula o IMC pela fórmula peso / altura²', () => {
  assert.strictEqual(Imc.calcular(70, 1.75), 70 / (1.75 * 1.75));
  assert.strictEqual(Imc.calcular(80, 2), 20);
});

test('formata o resultado com duas casas decimais e vírgula', () => {
  assert.strictEqual(Imc.formatar(Imc.calcular(70, 1.75)), '22,86');
  assert.strictEqual(Imc.formatar(20), '20,00');
  assert.strictEqual(Imc.formatar(23.015), '23,02');
});

test('converte números com vírgula ou ponto decimal', () => {
  assert.strictEqual(Imc.converterNumero('70,5'), 70.5);
  assert.strictEqual(Imc.converterNumero(' 1.75 '), 1.75);
  assert.strictEqual(Imc.converterNumero('80'), 80);
});

test('rejeita formatos que Number() aceitaria, mas não são decimais simples', () => {
  ['0x10', '1e2', '+70', '-70', 'Infinity', '1,2,3', '1.2.3', '70kg', ''].forEach((texto) => {
    assert.ok(Number.isNaN(Imc.converterNumero(texto)), texto);
  });
});

test('aceita entradas válidas', () => {
  const resultado = Imc.validar('70,5', '1,75');

  assert.strictEqual(resultado.valido, true);
  assert.deepStrictEqual(resultado.erros, { peso: null, altura: null });
});

test('aponta campos vazios com concordância correta', () => {
  const resultado = Imc.validar('', '   ');

  assert.strictEqual(resultado.valido, false);
  assert.strictEqual(resultado.erros.peso, 'Informe o peso.');
  assert.strictEqual(resultado.erros.altura, 'Informe a altura.');
});

test('rejeita texto, zero e números fora do padrão', () => {
  assert.strictEqual(Imc.validarCampo('abc', 'peso'), 'Digite apenas números no campo de peso.');
  assert.strictEqual(Imc.validarCampo('0x10', 'peso'), 'Digite apenas números no campo de peso.');
  assert.strictEqual(Imc.validarCampo('-1,7', 'altura'), 'Digite apenas números no campo de altura.');
  assert.strictEqual(Imc.validarCampo('0', 'altura'), 'A altura deve ser maior que zero.');
});

test('respeita os limites inclusivos de peso e altura', () => {
  assert.strictEqual(Imc.validarCampo('1', 'peso'), null);
  assert.strictEqual(Imc.validarCampo('500', 'peso'), null);
  assert.strictEqual(Imc.validarCampo('0,5', 'altura'), null);
  assert.strictEqual(Imc.validarCampo('2,5', 'altura'), null);

  assert.strictEqual(Imc.validarCampo('0,9', 'peso'), 'O peso deve estar entre 1 e 500 kg.');
  assert.strictEqual(Imc.validarCampo('500,1', 'peso'), 'O peso deve estar entre 1 e 500 kg.');
  assert.strictEqual(Imc.validarCampo('0,4', 'altura'), 'A altura deve estar entre 0,5 e 2,5 m.');
  assert.strictEqual(Imc.validarCampo('2,51', 'altura'), 'A altura deve estar entre 0,5 e 2,5 m.');
});
