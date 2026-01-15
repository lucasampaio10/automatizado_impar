const { test, expect } = require('@playwright/test');
const UsersApi = require('./api/UsersApi');
const AuthApi = require('./api/AuthApi');

test.describe('Testes de API - Usuários', () => {
  let usersApi;
  let authApi;
  let authToken;

  test.beforeAll(async ({ request }) => {
    // Autentica para obter token
    authApi = new AuthApi(request);
    const loginResponse = await authApi.login('admin@teste.com', 'admin123');

    if (loginResponse.status() === 200) {
      authToken = authApi.getToken();
    }
  });

  test.beforeEach(async ({ request }) => {
    usersApi = new UsersApi(request);
  });

  test.describe('GET /users', () => {
    test('deve listar todos os usuários', async () => {
      const response = await usersApi.listUsers({ token: authToken });

      expect(response.status()).toBe(200);

      const users = await response.json();
      expect(Array.isArray(users)).toBeTruthy();
    });

    test('deve listar usuários com paginação', async () => {
      const response = await usersApi.listUsersPaginated(1, 5, {
        token: authToken,
      });

      expect(response.status()).toBe(200);

      const data = await response.json();
      expect(data).toHaveProperty('data');
      expect(data).toHaveProperty('page');
      expect(data).toHaveProperty('total');
    });

    test('deve retornar 401 sem autenticação', async () => {
      const response = await usersApi.listUsers();

      expect(response.status()).toBe(401);
    });
  });

  test.describe('GET /users/:id', () => {
    test('deve buscar usuário por ID', async () => {
      const response = await usersApi.getUserById(1, { token: authToken });

      expect(response.status()).toBe(200);

      const user = await response.json();
      expect(user).toHaveProperty('id');
      expect(user).toHaveProperty('email');
      expect(user).toHaveProperty('name');
    });

    test('deve retornar 404 para usuário inexistente', async () => {
      const response = await usersApi.getUserById(99999, { token: authToken });

      expect(response.status()).toBe(404);
    });
  });

  test.describe('POST /users', () => {
    test('deve criar novo usuário', async () => {
      const newUser = {
        email: `teste_${Date.now()}@teste.com`,
        name: 'Usuário Teste',
        password: 'senha123',
      };

      const response = await usersApi.createUser(newUser, { token: authToken });

      expect(response.status()).toBe(201);

      const createdUser = await response.json();
      expect(createdUser.email).toBe(newUser.email);
      expect(createdUser.name).toBe(newUser.name);
      expect(createdUser).toHaveProperty('id');
    });

    test('deve retornar 400 com dados inválidos', async () => {
      const invalidUser = {
        email: 'email_invalido',
        name: '',
      };

      const response = await usersApi.createUser(invalidUser, {
        token: authToken,
      });

      expect(response.status()).toBe(400);
    });

    test('deve retornar 409 para email duplicado', async () => {
      const existingUser = {
        email: 'admin@teste.com',
        name: 'Admin Duplicado',
        password: 'senha123',
      };

      const response = await usersApi.createUser(existingUser, {
        token: authToken,
      });

      expect(response.status()).toBe(409);
    });
  });

  test.describe('PUT /users/:id', () => {
    test('deve atualizar usuário completamente', async () => {
      const updatedData = {
        email: `updated_${Date.now()}@teste.com`,
        name: 'Nome Atualizado',
        password: 'novaSenha123',
      };

      const response = await usersApi.updateUser(1, updatedData, {
        token: authToken,
      });

      expect(response.status()).toBe(200);

      const user = await response.json();
      expect(user.name).toBe(updatedData.name);
    });
  });

  test.describe('PATCH /users/:id', () => {
    test('deve atualizar parcialmente o usuário', async () => {
      const partialData = {
        name: 'Apenas Nome Atualizado',
      };

      const response = await usersApi.patchUser(1, partialData, {
        token: authToken,
      });

      expect(response.status()).toBe(200);

      const user = await response.json();
      expect(user.name).toBe(partialData.name);
    });
  });

  test.describe('DELETE /users/:id', () => {
    test('deve deletar usuário', async () => {
      // Primeiro cria um usuário para deletar
      const newUser = {
        email: `delete_${Date.now()}@teste.com`,
        name: 'Usuário Para Deletar',
        password: 'senha123',
      };

      const createResponse = await usersApi.createUser(newUser, {
        token: authToken,
      });
      const createdUser = await createResponse.json();

      // Agora deleta
      const deleteResponse = await usersApi.deleteUser(createdUser.id, {
        token: authToken,
      });

      expect(deleteResponse.status()).toBe(204);

      // Verifica que foi realmente deletado
      const getResponse = await usersApi.getUserById(createdUser.id, {
        token: authToken,
      });
      expect(getResponse.status()).toBe(404);
    });

    test('deve retornar 404 ao deletar usuário inexistente', async () => {
      const response = await usersApi.deleteUser(99999, { token: authToken });

      expect(response.status()).toBe(404);
    });
  });

  test.describe('Busca de usuários', () => {
    test('deve buscar usuário por email', async () => {
      const response = await usersApi.searchByEmail('admin@teste.com', {
        token: authToken,
      });

      expect(response.status()).toBe(200);

      const users = await response.json();
      expect(users.length).toBeGreaterThan(0);
      expect(users[0].email).toContain('admin');
    });

    test('deve buscar usuário por nome', async () => {
      const response = await usersApi.searchByName('Admin', {
        token: authToken,
      });

      expect(response.status()).toBe(200);

      const users = await response.json();
      expect(users.length).toBeGreaterThan(0);
    });
  });
});
