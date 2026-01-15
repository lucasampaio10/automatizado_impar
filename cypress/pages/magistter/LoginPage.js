const BasePage = require('../common/BasePage');

/**
 * LoginPage - Page Object para a página de login
 * Exemplo de implementação do padrão POM
 */
class LoginPage extends BasePage {
  // Seletores da página
  selectors = {
    cpfInput: '#login-identifier',
    passwordInput: '#login-password',
    loginButton: 'button.button-bg-samu-color-white',
    forgotPasswordLink: '[data-testid="forgot-password"]',
    signUpLink: '[data-testid="sign-up"]',
    errorMessage: '.error-message',
    successMessage: '.success-message',
    loadingSpinner: '.loading-spinner',
  };

  /**
   * Navega para página de login
   */
  visitLoginPage() {
    this.visit(Cypress.env('PORTAL_HML_MAGISTTER_URL') + 'login');
    return this;
  }

  /**
   * Preenche o campo de cpf
   * @param {string} cpf - cpf do usuário
   */
  fillCpf(cpf) {
    this.type(this.selectors.cpfInput, cpf);
    return this;
  }

  /**
   * Preenche o campo de senha
   * @param {string} password - Senha do usuário
   */
  fillPassword(password) {
    this.type(this.selectors.passwordInput, password);
    return this;
  }

  /**
   * Clica no botão de login
   */
  clickLoginButton() {
    this.click(this.selectors.loginButton);
    return this;
  }

  /**
   * Clica no link "Esqueci minha senha"
   */
  clickForgotPassword() {
    this.click(this.selectors.forgotPasswordLink);
    return this;
  }


  /**
   * Realiza login completo
   * @param {string} cpf - cpf do usuário
   * @param {string} password - Senha do usuário
   * @param {boolean} rememberMe - Marcar "Lembrar-me"
   */
  login(cpf, password, rememberMe = false) {
    this.fillCpf(cpf);
    this.fillPassword(password);

    if (rememberMe) {
      this.checkRememberMe();
    }

    this.clickLoginButton();
    return this;
  }

  /**
   * Verifica mensagem de erro
   * @param {string} message - Mensagem esperada
   */
  verifyErrorMessage(message) {
    this.shouldBeVisible(this.selectors.errorMessage);
    this.shouldContainText(this.selectors.errorMessage, message);
    return this;
  }

  /**
   * Verifica mensagem de sucesso
   * @param {string} message - Mensagem esperada
   */
  verifySuccessMessage(message) {
    this.shouldBeVisible(this.selectors.successMessage);
    this.shouldContainText(this.selectors.successMessage, message);
    return this;
  }

  /**
   * Verifica se loading está visível
   */
  verifyLoadingVisible() {
    this.shouldBeVisible(this.selectors.loadingSpinner);
    return this;
  }

  /**
   * Aguarda loading desaparecer
   */
  waitLoadingDisappear() {
    this.getElement(this.selectors.loadingSpinner).should('not.exist');
    return this;
  }

  /**
   * Verifica se campos de login estão visíveis
   */
  verifyLoginFormVisible() {
    this.shouldBeVisible(this.selectors.cpfInput);
    this.shouldBeVisible(this.selectors.passwordInput);
    this.shouldBeVisible(this.selectors.loginButton);
    return this;
  }

  /**
   * Verifica se está na página de login
   */
  verifyOnLoginPage() {
    this.verifyUrl('/login');
    this.verifyLoginFormVisible();
    return this;
  }

  /**
   * Limpa todos os campos do formulário
   */
  clearForm() {
    this.clear(this.selectors.cpfInput);
    this.clear(this.selectors.passwordInput);
    return this;
  }
}

module.exports = new LoginPage();
