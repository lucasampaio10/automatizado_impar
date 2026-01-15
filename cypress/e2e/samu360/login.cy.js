const loginPage = require('../../pages/samu360/LoginPage');
const homePage = require('../../pages/samu360/HomePage');

describe('Testes de Login samu360', () => {
  beforeEach(() => {
    loginPage.visitLoginPage();
  });

  describe('Login com sucesso samu360', () => {
    it('deve fazer login com credenciais válidas', () => {
      loginPage.login('62462073329', 'Impar@360');

      // Verifica redirecionamento para home
      homePage.verifyOnHomePage();
      homePage.verifyWelcomeMessage('Usuario');
    });
  });

  describe('Login com falha', () => {
    it('deve exibir erro com cpf inválido', () => {
      loginPage.login('62462073329', 'Impar@360');

      loginPage.verifyErrorMessage('CPF inválido');
    });

    it('deve exibir erro com senha incorreta', () => {
      loginPage.login('62462073329', 'Impar@360');

      loginPage.verifyErrorMessage('Credenciais inválidas');
    });

    it('deve exibir erro com campos vazios', () => {
      loginPage.clickLoginButton();

      loginPage.verifyErrorMessage('Preencha todos os campos');
    });

    it('deve exibir erro apenas com cpf preenchido', () => {
      loginPage.fillCpf('62462073329');
      loginPage.clickLoginButton();

      loginPage.verifyErrorMessage('Senha é obrigatória');
    });

    it('deve exibir erro apenas com senha preenchida', () => {
      loginPage.fillPassword('Impar@360');
      loginPage.clickLoginButton();

      loginPage.verifyErrorMessage('Email é obrigatório');
    });
  });

  describe('Navegação', () => {
    it('deve navegar para página de recuperação de senha', () => {
      loginPage.clickForgotPassword();

      loginPage.verifyUrl('/forgot-password');
    });

    it('deve navegar para página de cadastro', () => {
      loginPage.clickSignUp();

      loginPage.verifyUrl('/register');
    });
  });

  describe('Formulário de login', () => {
    it('deve exibir formulário corretamente', () => {
      loginPage.verifyLoginFormVisible();
    });

    it('deve limpar campos do formulário', () => {
      loginPage.fillCpf('62462073329');
      loginPage.fillPassword('Impar@360');
      loginPage.clearForm();

      loginPage.shouldHaveValue('#login-identifier', '');
      loginPage.shouldHaveValue('#login-password', '');
    });
  });

  describe('Login via API', () => {
    it('deve fazer login via API e acessar área protegida', () => {
      // Login via API (mais rápido)
      cy.loginViaApi('62462073329', 'Impar@360');

      // Acessa diretamente área protegida
      homePage.visitHomePage();
      homePage.verifyOnHomePage();
    });
  });
});
