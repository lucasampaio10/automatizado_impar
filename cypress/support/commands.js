// ***********************************************
// Comandos customizados do Cypress
// ***********************************************

/**
 * Comando para fazer login via API (mais rápido que UI)
 */
Cypress.Commands.add('loginViaApi', (email, password) => {
  cy.request({
    method: 'POST',
    url: `${Cypress.env('apiUrl')}/auth/login`,
    body: {
      email,
      password,
    },
  }).then((response) => {
    expect(response.status).to.eq(200);
    window.localStorage.setItem('token', response.body.token);
    window.localStorage.setItem('user', JSON.stringify(response.body.user));
  });
});

/**
 * Comando para fazer login via UI
 */
Cypress.Commands.add('loginViaUI', (email, password) => {
  cy.visit('/login');
  cy.get('#email').type(email);
  cy.get('#password').type(password);
  cy.get('[data-testid="login-button"]').click();
  cy.url().should('not.include', '/login');
});

/**
 * Comando para obter elemento por data-testid
 */
Cypress.Commands.add('getByTestId', (testId) => {
  return cy.get(`[data-testid="${testId}"]`);
});

/**
 * Comando para obter elemento por data-cy
 */
Cypress.Commands.add('getByCy', (dataCy) => {
  return cy.get(`[data-cy="${dataCy}"]`);
});

/**
 * Comando para interceptar requisição API
 */
Cypress.Commands.add('interceptApi', (method, url, alias, response = null) => {
  if (response) {
    cy.intercept(method, `${Cypress.env('apiUrl')}${url}`, response).as(alias);
  } else {
    cy.intercept(method, `${Cypress.env('apiUrl')}${url}`).as(alias);
  }
});

/**
 * Comando para esperar requisição API
 */
Cypress.Commands.add('waitForApi', (alias, timeout = 10000) => {
  return cy.wait(`@${alias}`, { timeout });
});

/**
 * Comando para verificar toast/notification
 */
Cypress.Commands.add('verifyToast', (message, type = 'success') => {
  cy.get(`.toast-${type}`).should('be.visible').and('contain.text', message);
});

/**
 * Comando para arrastar e soltar (drag and drop)
 */
Cypress.Commands.add('dragAndDrop', (sourceSelector, targetSelector) => {
  cy.get(sourceSelector).drag(targetSelector);
});

/**
 * Comando para verificar se está autenticado
 */
Cypress.Commands.add('isAuthenticated', () => {
  return cy.window().its('localStorage.token').should('exist');
});

/**
 * Comando para fazer logout
 */
Cypress.Commands.add('logout', () => {
  cy.window().then((win) => {
    win.localStorage.removeItem('token');
    win.localStorage.removeItem('user');
  });
  cy.clearCookies();
});

/**
 * Comando para preservar cookies entre testes
 */
Cypress.Commands.add('preserveSession', () => {
  Cypress.Cookies.preserveOnce('session_id', 'remember_token');
});

/**
 * Comando para verificar elemento dentro de iframe
 */
Cypress.Commands.add('iframe', (selector) => {
  return cy
    .get(selector)
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap);
});

/**
 * Comando para upload de arquivo
 */
Cypress.Commands.add('uploadFile', (selector, fileName, mimeType) => {
  cy.fixture(fileName, 'binary').then((fileContent) => {
    cy.get(selector).selectFile(
      {
        contents: Cypress.Buffer.from(fileContent),
        fileName: fileName,
        mimeType: mimeType,
      },
      { force: true }
    );
  });
});

/**
 * Comando para verificar resposta de API
 */
Cypress.Commands.add('verifyApiResponse', (alias, statusCode, bodyCheck) => {
  cy.wait(`@${alias}`).then((interception) => {
    expect(interception.response.statusCode).to.eq(statusCode);
    if (bodyCheck) {
      bodyCheck(interception.response.body);
    }
  });
});
