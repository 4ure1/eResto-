'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initAudienceTabs();
  initFaqAccordion();
});

// Bascule entre les panneaux "Client" et "Restaurateur"
function initAudienceTabs() {
  const tabButtons = document.querySelectorAll('.ap-tab-btn');
  const panels = document.querySelectorAll('.ap-tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;

      tabButtons.forEach(b => b.classList.toggle('active', b === btn));
      panels.forEach(p => p.classList.toggle('active', p.dataset.tabPanel === target));
    });
  });
}

// Ouvre/ferme les réponses FAQ, une seule à la fois
function initFaqAccordion() {
  const items = document.querySelectorAll('.ap-faq-item');

  items.forEach(item => {
    const question = item.querySelector('.ap-faq-question');
    if (!question) return;

    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      items.forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
}
