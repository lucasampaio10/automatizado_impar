const { test, expect } = require('@playwright/test');
const AuthApi = require('./api/AuthApi');

test.describe('Testes de API - Autenticação', () => {
  let authApi;

  test.beforeEach(async ({ request }) => {
    authApi = new AuthApi(request);
  });

  test.describe('POST /auth/login', () => {
    test('deve fazer login com credenciais válidas', async () => {
      const response = await authApi.login('admin@teste.com', 'admin123');

      expect(response.status()).toBe(200);

      const data = await response.json();
      expect(data).toHaveProperty('token');
      expect(data).toHaveProperty('user');
      expect(data.user).toHaveProperty('email');
    });

    test('deve retornar 401 com credenciais inválidas', async () => {
      const response = await authApi.login('admin@teste.com', 'senhaerrada');

      expect(response.status()).toBe(401);
    });

    test('deve retornar 400 com email inválido', async () => {
      const response = await authApi.login('emailinvalido', 'senha123');

      expect(response.status()).toBe(400);
    });

    test('deve retornar 400 sem email', async () => {
      const response = await authApi.login('', 'senha123');

      expect(response.status()).toBe(400);
    });

    test('deve retornar 400 sem senha', async () => {
      const response = await authApi.login('admin@teste.com', '');

      expect(response.status()).toBe(400);
    });
  });

  test.describe('POST /auth/register', () => {
    test('deve registrar novo usuário', async () => {
      const newUser = {
        email: `newuser_${Date.now()}@teste.com`,
        password: 'senha123',
        name: 'Novo Usuário',
      };

      const response = await authApi.register(newUser);

      expect(response.status()).toBe(201);

      const data = await response.json();
      expect(data).toHaveProperty('id');
      expect(data.email).toBe(newUser.email);
    });

    test('deve retornar 409 para email já existente', async () => {
      const existingUser = {
        email: 'admin@teste.com',
        password: 'senha123',
        name: 'Duplicado',
      };

      const response = await authApi.register(existingUser);

      expect(response.status()).toBe(409);
    });

    test('deve retornar 400 com senha fraca', async () => {
      const weakPassword = {
        email: `weak_${Date.now()}@teste.com`,
        password: '123',
        name: 'Senha Fraca',
      };

      const response = await authApi.register(weakPassword);

      expect(response.status()).toBe(400);
    });
  });

  test.describe('POST /auth/forgot-password', () => {
    test('deve enviar email de recuperação', async () => {
      const response = await authApi.forgotPassword('admin@teste.com');

      expect(response.status()).toBe(200);
    });

    test('deve retornar 404 para email não cadastrado', async () => {
      const response = await authApi.forgotPassword('naoexiste@teste.com');

      expect(response.status()).toBe(404);
    });
  });

  test.describe('GET /auth/me', () => {
    test('deve retornar dados do usuário logado', async () => {
      // Faz login primeiro
      await authApi.login('admin@teste.com', 'admin123');

      const response = await authApi.me();

      expect(response.status()).toBe(200);

      const data = await response.json();
      expect(data).toHaveProperty('email');
      expect(data).toHaveProperty('name');
    });

    test('deve retornar 401 sem autenticação', async () => {
      const response = await authApi.me();

      expect(response.status()).toBe(401);
    });
  });

  test.describe('POST /auth/logout', () => {
    test('deve fazer logout com sucesso', async () => {
      // Faz login primeiro
      await authApi.login('admin@teste.com', 'admin123');

      const response = await authApi.logout();

      expect(response.status()).toBe(200);

      // Verifica que token foi invalidado
      const meResponse = await authApi.me();
      expect(meResponse.status()).toBe(401);
    });
  });

  test.describe('POST /auth/refresh', () => {
    test('deve renovar token', async () => {
      // Faz login primeiro
      await authApi.login('admin@teste.com', 'admin123');
      const oldToken = authApi.getToken();

      const response = await authApi.refreshToken();

      expect(response.status()).toBe(200);

      const newToken = authApi.getToken();
      expect(newToken).not.toBe(oldToken);
    });
  });

  test.describe('POST /auth/change-password', () => {
    test('deve alterar senha com sucesso', async () => {
      // Cria usuário temporário
      const tempUser = {
        email: `temp_${Date.now()}@teste.com`,
        password: 'senhaAntiga123',
        name: 'Temporário',
      };

      await authApi.register(tempUser);
      await authApi.login(tempUser.email, tempUser.password);

      const response = await authApi.changePassword(
        'senhaAntiga123',
        'senhaNova456'
      );

      expect(response.status()).toBe(200);
    });

    test('deve retornar 400 com senha atual incorreta', async () => {
      await authApi.login('admin@teste.com', 'admin123');

      const response = await authApi.changePassword('senhaErrada', 'novaSenha');

      expect(response.status()).toBe(400);
    });
  });
});
