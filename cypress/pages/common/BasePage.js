/**
 * BasePage - Classe base para todas as páginas (Page Object Model)
 * Contém métodos comuns reutilizáveis em todas as páginas
 */
class BasePage {
  /**
   * Navega para uma URL específica
   * @param {string} path - Caminho da URL
   */
  visit(path) {
    cy.visit(path);
    return this;
  }

  /**
   * Obtém um elemento pelo seletor
   * @param {string} selector - Seletor CSS
   */
  getElement(selector) {
    return cy.get(selector);
  }

  /**
   * Obtém elemento por data-testid
   * @param {string} testId - Valor do data-testid
   */
  getByTestId(testId) {
    return cy.get(`[data-testid="${testId}"]`);
  }

  /**
   * Obtém elemento por data-cy
   * @param {string} dataCy - Valor do data-cy
   */
  getByCy(dataCy) {
    return cy.get(`[data-cy="${dataCy}"]`);
  }

  /**
   * Clica em um elemento
   * @param {string} selector - Seletor CSS
   */
  click(selector) {
    this.getElement(selector).click();
    return this;
  }

  /**
   * Digita texto em um campo
   * @param {string} selector - Seletor CSS
   * @param {string} text - Texto a ser digitado
   */
  type(selector, text) {
    this.getElement(selector).clear().type(text);
    return this;
  }

  /**
   * Limpa um campo de input
   * @param {string} selector - Seletor CSS
   */
  clear(selector) {
    this.getElement(selector).clear();
    return this;
  }

  /**
   * Verifica se elemento está visível
   * @param {string} selector - Seletor CSS
   */
  shouldBeVisible(selector) {
    this.getElement(selector).should('be.visible');
    return this;
  }

  /**
   * Verifica se elemento não está visível
   * @param {string} selector - Seletor CSS
   */
  shouldNotBeVisible(selector) {
    this.getElement(selector).should('not.be.visible');
    return this;
  }

  /**
   * Verifica se elemento existe
   * @param {string} selector - Seletor CSS
   */
  shouldExist(selector) {
    this.getElement(selector).should('exist');
    return this;
  }

  /**
   * Verifica se elemento contém texto
   * @param {string} selector - Seletor CSS
   * @param {string} text - Texto esperado
   */
  shouldContainText(selector, text) {
    this.getElement(selector).should('contain.text', text);
    return this;
  }

  /**
   * Verifica se elemento tem texto exato
   * @param {string} selector - Seletor CSS
   * @param {string} text - Texto esperado
   */
  shouldHaveText(selector, text) {
    this.getElement(selector).should('have.text', text);
    return this;
  }

  /**
   * Verifica se input tem valor
   * @param {string} selector - Seletor CSS
   * @param {string} value - Valor esperado
   */
  shouldHaveValue(selector, value) {
    this.getElement(selector).should('have.value', value);
    return this;
  }

  /**
   * Espera elemento carregar
   * @param {string} selector - Seletor CSS
   * @param {number} timeout - Timeout em ms
   */
  waitForElement(selector, timeout = 10000) {
    this.getElement(selector).should('exist', { timeout });
    return this;
  }

  /**
   * Scroll até elemento
   * @param {string} selector - Seletor CSS
   */
  scrollTo(selector) {
    this.getElement(selector).scrollIntoView();
    return this;
  }

  /**
   * Seleciona opção em dropdown
   * @param {string} selector - Seletor CSS
   * @param {string} value - Valor a selecionar
   */
  select(selector, value) {
    this.getElement(selector).select(value);
    return this;
  }

  /**
   * Verifica URL atual
   * @param {string} url - URL esperada
   */
  verifyUrl(url) {
    cy.url().should('include', url);
    return this;
  }

  /**
   * Obtém título da página
   */
  getTitle() {
    return cy.title();
  }

  /**
   * Verifica título da página
   * @param {string} title - Título esperado
   */
  verifyTitle(title) {
    cy.title().should('eq', title);
    return this;
  }

  /**
   * Tira screenshot
   * @param {string} name - Nome do screenshot
   */
  takeScreenshot(name) {
    cy.screenshot(name);
    return this;
  }

  /**
   * Aguarda tempo específico (usar com moderação)
   * @param {number} ms - Milissegundos
   */
  wait(ms) {
    cy.wait(ms);
    return this;
  }

  /**
   * Hover sobre elemento
   * @param {string} selector - Seletor CSS
   */
  hover(selector) {
    this.getElement(selector).trigger('mouseover');
    return this;
  }

  /**
   * Força clique em elemento (ignora visibilidade)
   * @param {string} selector - Seletor CSS
   */
  forceClick(selector) {
    this.getElement(selector).click({ force: true });
    return this;
  }

  /**
   * Upload de arquivo
   * @param {string} selector - Seletor do input file
   * @param {string} filePath - Caminho do arquivo
   */
  uploadFile(selector, filePath) {
    this.getElement(selector).selectFile(filePath);
    return this;
  }
}

module.exports = BasePage;
