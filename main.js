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
