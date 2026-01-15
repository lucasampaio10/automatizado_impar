/**
 * BasePage - Classe base para Page Objects mobile
 * Contém métodos comuns reutilizáveis em todas as páginas
 */
class BasePage {
  /**
   * Obtém elemento pelo seletor
   * @param {string} selector - Seletor do elemento
   */
  async getElement(selector) {
    return await $(selector);
  }

  /**
   * Obtém múltiplos elementos pelo seletor
   * @param {string} selector - Seletor dos elementos
   */
  async getElements(selector) {
    return await $$(selector);
  }

  /**
   * Clica em elemento
   * @param {string} selector - Seletor do elemento
   */
  async click(selector) {
    const element = await this.getElement(selector);
    await element.waitForDisplayed();
    await element.click();
  }

  /**
   * Digita texto em campo
   * @param {string} selector - Seletor do elemento
   * @param {string} text - Texto a digitar
   */
  async type(selector, text) {
    const element = await this.getElement(selector);
    await element.waitForDisplayed();
    await element.setValue(text);
  }

  /**
   * Limpa campo e digita
   * @param {string} selector - Seletor do elemento
   * @param {string} text - Texto a digitar
   */
  async clearAndType(selector, text) {
    const element = await this.getElement(selector);
    await element.waitForDisplayed();
    await element.clearValue();
    await element.setValue(text);
  }

  /**
   * Obtém texto do elemento
   * @param {string} selector - Seletor do elemento
   */
  async getText(selector) {
    const element = await this.getElement(selector);
    await element.waitForDisplayed();
    return await element.getText();
  }

  /**
   * Obtém atributo do elemento
   * @param {string} selector - Seletor do elemento
   * @param {string} attribute - Nome do atributo
   */
  async getAttribute(selector, attribute) {
    const element = await this.getElement(selector);
    return await element.getAttribute(attribute);
  }

  /**
   * Verifica se elemento está visível
   * @param {string} selector - Seletor do elemento
   */
  async isDisplayed(selector) {
    const element = await this.getElement(selector);
    return await element.isDisplayed();
  }

  /**
   * Verifica se elemento está habilitado
   * @param {string} selector - Seletor do elemento
   */
  async isEnabled(selector) {
    const element = await this.getElement(selector);
    return await element.isEnabled();
  }

  /**
   * Verifica se elemento existe
   * @param {string} selector - Seletor do elemento
   */
  async isExisting(selector) {
    const element = await this.getElement(selector);
    return await element.isExisting();
  }

  /**
   * Aguarda elemento ficar visível
   * @param {string} selector - Seletor do elemento
   * @param {number} timeout - Tempo limite em ms
   */
  async waitForDisplayed(selector, timeout = 10000) {
    const element = await this.getElement(selector);
    await element.waitForDisplayed({ timeout });
  }

  /**
   * Aguarda elemento existir
   * @param {string} selector - Seletor do elemento
   * @param {number} timeout - Tempo limite em ms
   */
  async waitForExist(selector, timeout = 10000) {
    const element = await this.getElement(selector);
    await element.waitForExist({ timeout });
  }

  /**
   * Aguarda elemento ser clicável
   * @param {string} selector - Seletor do elemento
   * @param {number} timeout - Tempo limite em ms
   */
  async waitForClickable(selector, timeout = 10000) {
    const element = await this.getElement(selector);
    await element.waitForClickable({ timeout });
  }

  /**
   * Aguarda elemento desaparecer
   * @param {string} selector - Seletor do elemento
   * @param {number} timeout - Tempo limite em ms
   */
  async waitForNotDisplayed(selector, timeout = 10000) {
    const element = await this.getElement(selector);
    await element.waitForDisplayed({ timeout, reverse: true });
  }

  /**
   * Scroll para baixo
   */
  async scrollDown() {
    await browser.execute('mobile: scroll', { direction: 'down' });
  }

  /**
   * Scroll para cima
   */
  async scrollUp() {
    await browser.execute('mobile: scroll', { direction: 'up' });
  }

  /**
   * Scroll até elemento
   * @param {string} selector - Seletor do elemento
   */
  async scrollToElement(selector) {
    const element = await this.getElement(selector);
    await element.scrollIntoView();
  }

  /**
   * Swipe horizontal
   * @param {string} direction - Direção (left ou right)
   */
  async swipe(direction) {
    const { width, height } = await browser.getWindowSize();
    const startX = direction === 'left' ? width * 0.8 : width * 0.2;
    const endX = direction === 'left' ? width * 0.2 : width * 0.8;
    const y = height * 0.5;

    await browser.touchAction([
      { action: 'press', x: startX, y },
      { action: 'wait', ms: 500 },
      { action: 'moveTo', x: endX, y },
      { action: 'release' },
    ]);
  }

  /**
   * Tira screenshot
   * @param {string} name - Nome do screenshot
   */
  async takeScreenshot(name) {
    await browser.saveScreenshot(`./screenshots/${name}.png`);
  }

  /**
   * Pausa execução
   * @param {number} ms - Milissegundos
   */
  async pause(ms) {
    await browser.pause(ms);
  }

  /**
   * Volta para tela anterior (Android)
   */
  async pressBack() {
    await browser.back();
  }

  /**
   * Esconde teclado
   */
  async hideKeyboard() {
    try {
      await browser.hideKeyboard();
    } catch (e) {
      // Teclado pode não estar visível
    }
  }

  /**
   * Obtém contextos disponíveis (webview/native)
   */
  async getContexts() {
    return await browser.getContexts();
  }

  /**
   * Muda para contexto específico
   * @param {string} context - Nome do contexto
   */
  async switchContext(context) {
    await browser.switchContext(context);
  }

  /**
   * Muda para webview
   */
  async switchToWebview() {
    const contexts = await this.getContexts();
    const webview = contexts.find((c) => c.includes('WEBVIEW'));
    if (webview) {
      await this.switchContext(webview);
    }
  }

  /**
   * Muda para nativo
   */
  async switchToNative() {
    await this.switchContext('NATIVE_APP');
  }
}

module.exports = BasePage;
