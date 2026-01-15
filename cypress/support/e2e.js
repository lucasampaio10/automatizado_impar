// ***********************************************************
// Este arquivo é processado e carregado automaticamente antes
// dos seus arquivos de teste.
//
// Você pode ler mais aqui:
// https://on.cypress.io/configuration
// ***********************************************************

import './commands';

// Esconde logs de fetch/XHR no console
const app = window.top;
if (!app.document.head.querySelector('[data-hide-command-log-request]')) {
  const style = app.document.createElement('style');
  style.innerHTML =
    '.command-name-request, .command-name-xhr { display: none }';
  style.setAttribute('data-hide-command-log-request', '');
  app.document.head.appendChild(style);
}

// Trata erros não capturados
Cypress.on('uncaught:exception', (err, runnable) => {
  // Retorne false para prevenir que Cypress falhe o teste
  console.log('Uncaught exception:', err.message);
  return false;
});

// Hook antes de cada teste
beforeEach(() => {
  // Limpa cookies e localStorage antes de cada teste
  cy.clearCookies();
  cy.clearLocalStorage();
});

// Hook após cada teste
afterEach(function () {
  // Tira screenshot em caso de falha
  if (this.currentTest?.state === 'failed') {
    const testName = this.currentTest.title.replace(/\s+/g, '-');
    cy.screenshot(`failed-${testName}`, {timeout: 60000});
  }
});
