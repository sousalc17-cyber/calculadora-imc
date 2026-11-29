/**
 * Regras de domínio da calculadora de IMC.
 *
 * Funções puras: não acessam o DOM e não alteram estado externo.
 * Expostas em `window.Imc` no navegador e em `module.exports` no Node,
 * o que permite verificar a lógica sem abrir a página.
 */
var Imc = (function () {
  'use strict';

  /** Faixas aceitas para cada campo, na unidade indicada na interface. */
  var LIMITES = {
    peso: { min: 1, max: 500, unidade: 'kg' },
    altura: { min: 0.5, max: 2.5, unidade: 'm' }
  };

  /**
   * Nome de cada campo nas mensagens: `sujeito` abre a frase e `campo`
   * aparece em posição de complemento, mantendo a concordância correta.
   */
  var ROTULOS = {
    peso: { sujeito: 'O peso', campo: 'no campo de peso', vazio: 'Informe o peso.' },
    altura: { sujeito: 'A altura', campo: 'no campo de altura', vazio: 'Informe a altura.' }
  };

  /** Dígitos com, no máximo, um separador decimal (ponto ou vírgula). */
  var FORMATO_DECIMAL = /^\d+([.,]\d+)?$/;

  /**
   * Converte o texto digitado em número.
   *
   * Aceita vírgula decimal (padrão pt-BR) e ponto decimal, além de
   * espaços em volta. Qualquer outro formato (hexadecimal, notação
   * científica, sinal, letras) resulta em NaN.
   */
  function converterNumero(texto) {
    if (typeof texto !== 'string') {
      return NaN;
    }

    var limpo = texto.trim();

    if (!FORMATO_DECIMAL.test(limpo)) {
      return NaN;
    }

    return Number(limpo.replace(',', '.'));
  }

  function formatarLimite(valor) {
    return String(valor).replace('.', ',');
  }

  /**
   * Valida um campo e devolve a mensagem de erro, ou null se estiver válido.
   *
   * @param {string} valorDigitado Texto bruto vindo do formulário.
   * @param {'peso'|'altura'} campo Nome do campo, usado na mensagem.
   * @returns {string|null}
   */
  function validarCampo(valorDigitado, campo) {
    var limite = LIMITES[campo];
    var rotulo = ROTULOS[campo];
    var texto = typeof valorDigitado === 'string' ? valorDigitado.trim() : '';

    if (texto === '') {
      return rotulo.vazio;
    }

    var numero = converterNumero(texto);

    if (Number.isNaN(numero)) {
      return 'Digite apenas números ' + rotulo.campo + '.';
    }

    if (numero <= 0) {
      return rotulo.sujeito + ' deve ser maior que zero.';
    }

    if (numero < limite.min || numero > limite.max) {
      return (
        rotulo.sujeito + ' deve estar entre ' +
        formatarLimite(limite.min) + ' e ' +
        formatarLimite(limite.max) + ' ' + limite.unidade + '.'
      );
    }

    return null;
  }

  /**
   * Calcula o IMC pela fórmula peso / altura².
   *
   * Assume entradas já validadas.
   *
   * @param {number} peso Peso em quilogramas.
   * @param {number} altura Altura em metros.
   * @returns {number}
   */
  function calcular(peso, altura) {
    return peso / (altura * altura);
  }

  /**
   * Formata o IMC com duas casas decimais, usando vírgula decimal.
   *
   * @param {number} valor
   * @returns {string}
   */
  function formatar(valor) {
    return valor.toFixed(2).replace('.', ',');
  }

  /**
   * Valida os dois campos de uma vez.
   *
   * @param {string} pesoDigitado
   * @param {string} alturaDigitada
   * @returns {{valido: boolean, erros: {peso: string|null, altura: string|null}}}
   */
  function validar(pesoDigitado, alturaDigitada) {
    var erros = {
      peso: validarCampo(pesoDigitado, 'peso'),
      altura: validarCampo(alturaDigitada, 'altura')
    };

    return {
      valido: erros.peso === null && erros.altura === null,
      erros: erros
    };
  }

  return {
    LIMITES: LIMITES,
    converterNumero: converterNumero,
    validarCampo: validarCampo,
    validar: validar,
    calcular: calcular,
    formatar: formatar
  };
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = Imc;
}
