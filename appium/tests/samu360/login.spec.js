const loginPage = require('../../pages/samu360/LoginPage');
const homePage = require('../../pages/samu360/HomePage');

describe('Testes de Login Mobile', () => {
  beforeEach(async () => {
    // Garante que está na tela de login
    await loginPage.verifyOnLoginScreen();
  });

  describe('Login com sucesso', () => {
    it('deve fazer login com credenciais válidas', async () => {
      await loginPage.login('usuario@teste.com', 'senha123');

      await loginPage.waitForLoadingToDisappear();
      await homePage.verifyOnHomeScreen();
      await homePage.verifyWelcomeMessage('Usuario');
    });

    it('deve fazer login com "lembrar-me" marcado', async () => {
      await loginPage.login('usuario@teste.com', 'senha123', true);

      await loginPage.waitForLoadingToDisappear();
      await homePage.verifyOnHomeScreen();
    });
  });

  describe('Login com falha', () => {
    it('deve exibir erro com email inválido', async () => {
      await loginPage.login('emailinvalido', 'senha123');

      await loginPage.verifyErrorMessage('Email inválido');
    });

    it('deve exibir erro com senha incorreta', async () => {
      await loginPage.login('usuario@teste.com', 'senhaerrada');

      await loginPage.verifyErrorMessage('Credenciais inválidas');
    });

    it('deve exibir erro com campos vazios', async () => {
      await loginPage.clickLoginButton();

      await loginPage.verifyErrorMessage('Preencha todos os campos');
    });
  });

  describe('Navegação', () => {
    it('deve navegar para recuperação de senha', async () => {
      await loginPage.clickForgotPassword();

      // Verificar se está na tela de recuperação de senha
      // Adicionar verificação específica da tela
    });

    it('deve navegar para cadastro', async () => {
      await loginPage.clickSignUp();

      // Verificar se está na tela de cadastro
      // Adicionar verificação específica da tela
    });
  });

  describe('Login social', () => {
    it('deve iniciar login com Google', async () => {
      await loginPage.loginWithGoogle();

      // Verificar se abriu modal/webview do Google
    });

    it('deve iniciar login com Facebook', async () => {
      await loginPage.loginWithFacebook();

      // Verificar se abriu modal/webview do Facebook
    });
  });

  describe('Formulário', () => {
    it('deve limpar campos do formulário', async () => {
      await loginPage.fillEmail('teste@email.com');
      await loginPage.fillPassword('senha');
      await loginPage.clearForm();

      const emailValue = await loginPage.getEmailValue();
      expect(emailValue).toBe('');
    });

    it('botão de login deve estar habilitado', async () => {
      const isEnabled = await loginPage.isLoginButtonEnabled();
      expect(isEnabled).toBe(true);
    });
  });

  afterEach(async () => {
    // Tira screenshot após cada teste
    const testName = expect.getState().currentTestName.replace(/\s+/g, '-');
    await loginPage.takeScreenshot(`login-${testName}`);
  });
});
