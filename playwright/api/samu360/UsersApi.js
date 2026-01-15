const BaseApi = require('./BaseApi');

/**
 * UsersApi - Classe para endpoints de usuários
 * Exemplo de implementação do padrão POM para API
 */
class UsersApi extends BaseApi {
  constructor(request) {
    super(request);
    this.endpoint = '/users';
  }

  /**
   * Lista todos os usuários
   * @param {object} options - Opções (token, params)
   */
  async listUsers(options = {}) {
    return await this.get(this.endpoint, options);
  }

  /**
   * Lista usuários com paginação
   * @param {number} page - Página
   * @param {number} limit - Limite por página
   * @param {object} options - Opções adicionais
   */
  async listUsersPaginated(page = 1, limit = 10, options = {}) {
    return await this.get(this.endpoint, {
      ...options,
      params: { page, limit },
    });
  }

  /**
   * Busca usuário por ID
   * @param {string|number} userId - ID do usuário
   * @param {object} options - Opções (token)
   */
  async getUserById(userId, options = {}) {
    return await this.get(`${this.endpoint}/${userId}`, options);
  }

  /**
   * Cria novo usuário
   * @param {object} userData - Dados do usuário
   * @param {object} options - Opções (token)
   */
  async createUser(userData, options = {}) {
    return await this.post(this.endpoint, userData, options);
  }

  /**
   * Atualiza usuário (PUT - substituição completa)
   * @param {string|number} userId - ID do usuário
   * @param {object} userData - Dados do usuário
   * @param {object} options - Opções (token)
   */
  async updateUser(userId, userData, options = {}) {
    return await this.put(`${this.endpoint}/${userId}`, userData, options);
  }

  /**
   * Atualiza parcialmente usuário (PATCH)
   * @param {string|number} userId - ID do usuário
   * @param {object} userData - Dados parciais do usuário
   * @param {object} options - Opções (token)
   */
  async patchUser(userId, userData, options = {}) {
    return await this.patch(`${this.endpoint}/${userId}`, userData, options);
  }

  /**
   * Deleta usuário
   * @param {string|number} userId - ID do usuário
   * @param {object} options - Opções (token)
   */
  async deleteUser(userId, options = {}) {
    return await this.delete(`${this.endpoint}/${userId}`, options);
  }

  /**
   * Busca usuários por email
   * @param {string} email - Email para buscar
   * @param {object} options - Opções (token)
   */
  async searchByEmail(email, options = {}) {
    return await this.get(this.endpoint, {
      ...options,
      params: { email },
    });
  }

  /**
   * Busca usuários por nome
   * @param {string} name - Nome para buscar
   * @param {object} options - Opções (token)
   */
  async searchByName(name, options = {}) {
    return await this.get(this.endpoint, {
      ...options,
      params: { name },
    });
  }

  /**
   * Valida estrutura do usuário
   * @param {object} user - Objeto usuário
   */
  validateUserStructure(user) {
    const requiredFields = ['id', 'email', 'name'];
    return this.validateJsonStructure(user, requiredFields);
  }

  /**
   * Valida lista de usuários
   * @param {array} users - Array de usuários
   */
  validateUsersList(users) {
    if (!Array.isArray(users)) {
      throw new Error('Expected array of users');
    }
    users.forEach((user) => this.validateUserStructure(user));
    return true;
  }
}

module.exports = UsersApi;
