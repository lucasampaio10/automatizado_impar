const BasePage = require('../common/BasePage');

/**
 * LoginPage - Page Object para tela de login mobile
 */
class LoginPage extends BasePage {
  // Seletores Android
  get androidSelectors() {
    return {
      emailInput: '~email-input',
      passwordInput: '~password-input',
      loginButton: '~login-button',
      rememberMeCheckbox: '~remember-me',
      forgotPasswordLink: '~forgot-password',
      signUpLink: '~sign-up',
      errorMessage: '~error-message',
      successMessage: '~success-message',
      loadingSpinner: '~loading',
      googleLoginButton: '~google-login',
      facebookLoginButton: '~facebook-login',
      biometricButton: '~biometric-login',
    };
  }

  // Seletores iOS
  get iosSelectors() {
    return {
      emailInput: '~email-input',
      passwordInput: '~password-input',
      loginButton: '~login-button',
      rememberMeCheckbox: '~remember-me',
      forgotPasswordLink: '~forgot-password',
      signUpLink: '~sign-up',
      errorMessage: '~error-message',
      successMessage: '~success-message',
      loadingSpinner: '~loading',
      googleLoginButton: '~google-login',
      facebookLoginButton: '~facebook-login',
      biometricButton: '~biometric-login',
    };
  }

  // Obtém seletores baseado na plataforma
  get selectors() {
    const platform = browser.capabilities.platformName;
    return platform === 'iOS' ? this.iosSelectors : this.androidSelectors;
  }

  /**
   * Preenche campo de email
   * @param {string} email - Email do usuário
   */
  async fillEmail(email) {
    await this.clearAndType(this.selectors.emailInput, email);
    await this.hideKeyboard();
  }

  /**
   * Preenche campo de senha
   * @param {string} password - Senha do usuário
   */
  async fillPassword(password) {
    await this.clearAndType(this.selectors.passwordInput, password);
    await this.hideKeyboard();
  }

  /**
   * Clica no botão de login
   */
  async clickLoginButton() {
    await this.click(this.selectors.loginButton);
  }

  /**
   * Marca checkbox "Lembrar-me"
   */
  async checkRememberMe() {
    const checkbox = await this.getElement(this.selectors.rememberMeCheckbox);
    const isChecked = await checkbox.getAttribute('checked');
    if (isChecked !== 'true') {
      await this.click(this.selectors.rememberMeCheckbox);
    }
  }

  /**
   * Desmarca checkbox "Lembrar-me"
   */
  async uncheckRememberMe() {
    const checkbox = await this.getElement(this.selectors.rememberMeCheckbox);
    const isChecked = await checkbox.getAttribute('checked');
    if (isChecked === 'true') {
      await this.click(this.selectors.rememberMeCheckbox);
    }
  }

  /**
   * Clica em "Esqueci minha senha"
   */
  async clickForgotPassword() {
    await this.click(this.selectors.forgotPasswordLink);
  }

  /**
   * Clica em "Cadastrar"
   */
  async clickSignUp() {
    await this.click(this.selectors.signUpLink);
  }

  /**
   * Realiza login completo
   * @param {string} email - Email do usuário
   * @param {string} password - Senha do usuário
   * @param {boolean} rememberMe - Marcar lembrar-me
   */
  async login(email, password, rememberMe = false) {
    await this.fillEmail(email);
    await this.fillPassword(password);

    if (rememberMe) {
      await this.checkRememberMe();
    }

    await this.clickLoginButton();
  }

  /**
   * Login com Google
   */
  async loginWithGoogle() {
    await this.click(this.selectors.googleLoginButton);
  }

  /**
   * Login com Facebook
   */
  async loginWithFacebook() {
    await this.click(this.selectors.facebookLoginButton);
  }

  /**
   * Login biométrico
   */
  async loginWithBiometric() {
    await this.click(this.selectors.biometricButton);
  }

  /**
   * Verifica mensagem de erro
   * @param {string} expectedMessage - Mensagem esperada
   */
  async verifyErrorMessage(expectedMessage) {
    await this.waitForDisplayed(this.selectors.errorMessage);
    const message = await this.getText(this.selectors.errorMessage);
    expect(message).toContain(expectedMessage);
  }

  /**
   * Verifica mensagem de sucesso
   * @param {string} expectedMessage - Mensagem esperada
   */
  async verifySuccessMessage(expectedMessage) {
    await this.waitForDisplayed(this.selectors.successMessage);
    const message = await this.getText(this.selectors.successMessage);
    expect(message).toContain(expectedMessage);
  }

  /**
   * Aguarda loading desaparecer
   */
  async waitForLoadingToDisappear() {
    await this.waitForNotDisplayed(this.selectors.loadingSpinner);
  }

  /**
   * Verifica se está na tela de login
   */
  async verifyOnLoginScreen() {
    await this.waitForDisplayed(this.selectors.emailInput);
    await this.waitForDisplayed(this.selectors.passwordInput);
    await this.waitForDisplayed(this.selectors.loginButton);
  }

  /**
   * Limpa formulário de login
   */
  async clearForm() {
    const emailElement = await this.getElement(this.selectors.emailInput);
    const passwordElement = await this.getElement(this.selectors.passwordInput);

    await emailElement.clearValue();
    await passwordElement.clearValue();
  }

  /**
   * Verifica se botão de login está habilitado
   */
  async isLoginButtonEnabled() {
    return await this.isEnabled(this.selectors.loginButton);
  }

  /**
   * Obtém valor do campo de email
   */
  async getEmailValue() {
    return await this.getText(this.selectors.emailInput);
  }
}

module.exports = new LoginPage();
