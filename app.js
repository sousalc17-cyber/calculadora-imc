/**
 * Ligação entre o formulário e as regras de domínio em `imc.js`.
 *
 * Responsabilidades: ler os campos, delegar validação e cálculo,
 * e refletir o resultado ou os erros no DOM.
 */
(function () {
  'use strict';

  var form = document.getElementById('form-imc');
  var campoPeso = document.getElementById('peso');
  var campoAltura = document.getElementById('altura');
  var erroPeso = document.getElementById('erro-peso');
  var erroAltura = document.getElementById('erro-altura');
  var resultado = document.getElementById('resultado');

  /**
   * Remove o erro de um campo.
   *
   * @param {HTMLInputElement} campo
   * @param {HTMLElement} elementoErro
   */
  function limparCampo(campo, elementoErro) {
    campo.classList.remove('invalido');
    campo.removeAttribute('aria-invalid');
    elementoErro.textContent = '';
  }

  /** Esconde o resultado anterior. */
  function limparResultado() {
    resultado.textContent = '';
    resultado.classList.remove('visivel');
  }

  /** Limpa mensagens, marcações de erro e resultado. */
  function limparEstado() {
    limparCampo(campoPeso, erroPeso);
    limparCampo(campoAltura, erroAltura);
    limparResultado();
  }

  /**
   * Exibe o erro de um campo.
   *
   * @param {HTMLInputElement} campo
   * @param {HTMLElement} elementoErro
   * @param {string} mensagem
   */
  function exibirErro(campo, elementoErro, mensagem) {
    campo.classList.add('invalido');
    campo.setAttribute('aria-invalid', 'true');
    elementoErro.textContent = mensagem;
  }

  form.addEventListener('submit', function (evento) {
    evento.preventDefault();
    limparEstado();

    var textoPeso = campoPeso.value;
    var textoAltura = campoAltura.value;
    var validacao = Imc.validar(textoPeso, textoAltura);

    if (!validacao.valido) {
      if (validacao.erros.peso) {
        exibirErro(campoPeso, erroPeso, validacao.erros.peso);
      }

      if (validacao.erros.altura) {
        exibirErro(campoAltura, erroAltura, validacao.erros.altura);
      }

      // Foco no primeiro campo com problema, para leitor de tela e teclado.
      var primeiroInvalido = validacao.erros.peso ? campoPeso : campoAltura;
      primeiroInvalido.focus();
      return;
    }

    var peso = Imc.converterNumero(textoPeso);
    var altura = Imc.converterNumero(textoAltura);
    var valor = Imc.calcular(peso, altura);

    resultado.textContent = 'Seu IMC é ' + Imc.formatar(valor) + '.';
    resultado.classList.add('visivel');
  });

  // Ao corrigir um campo, o erro dele desaparece assim que o usuário digita.
  [
    { campo: campoPeso, erro: erroPeso },
    { campo: campoAltura, erro: erroAltura }
  ].forEach(function (par) {
    par.campo.addEventListener('input', function () {
      limparCampo(par.campo, par.erro);
      limparResultado();
    });
  });
})();
