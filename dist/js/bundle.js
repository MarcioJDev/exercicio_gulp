// main.js — Lógica principal da aplicação
(function () {
  'use strict';

  /**
   * Inicializa a aplicação após o DOM estar pronto.
   */
  function init() {
    console.log('Aplicação iniciada em:', Utils.formatarData(new Date()));
    configurarNavegacao();
    configurarCards();
  }

  /**
   * Adiciona comportamento de navegação ativa.
   */
  function configurarNavegacao() {
    var links = Utils.$$('nav a');
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        links.forEach(function (l) { l.classList.remove('active'); });
        this.classList.add('active');
      });
    });
  }

  /**
   * Animação simples de entrada nos cards.
   */
  function configurarCards() {
    var cards = Utils.$$('.card');
    cards.forEach(function (card, i) {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      setTimeout(function () {
        card.style.transition = 'all 0.4s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, i * 150);
    });
  }

  // Aguarda o DOM estar carregado
  document.addEventListener('DOMContentLoaded', init);
})();

// utils.js — Funções utilitárias
(function () {
  'use strict';

  /**
   * Seleciona um elemento do DOM.
   * @param {string} selector
   * @returns {Element|null}
   */
  function $(selector) {
    return document.querySelector(selector);
  }

  /**
   * Seleciona múltiplos elementos do DOM.
   * @param {string} selector
   * @returns {NodeList}
   */
  function $$(selector) {
    return document.querySelectorAll(selector);
  }

  /**
   * Formata uma data no padrão brasileiro.
   * @param {Date} date
   * @returns {string}
   */
  function formatarData(date) {
    return new Intl.DateTimeFormat('pt-BR').format(date);
  }

  // Expõe utilitários globalmente
  window.Utils = { $, $$, formatarData };
})();
