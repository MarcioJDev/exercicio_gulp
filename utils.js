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
