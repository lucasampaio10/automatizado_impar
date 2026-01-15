const BaseApi = require('./BaseApi');

/**
 * AuthApi - Classe para endpoints de autenticação
 */
class AuthApi extends BaseApi {
  constructor(request) {
    super(request);
    this.endpoint = '/auth';
    this.token = null;
  }

  /**
   * Realiza login
   * @param {string} email - Email do usuário
   * @param {string} password - Senha do usuário
   */
  async login(email, password) {
    const response = await this.post(`${this.endpoint}/login`, {
      email,
      password,
    });

    if (response.status() === 200) {
      const json = await this.getJson(response);
      this.token = json.token;
    }

    return response;
  }

  /**
   * Realiza logout
   */
  async logout() {
    const response = await this.post(
      `${this.endpoint}/logout`,
      {},
      { token: this.token }
    );

    if (response.status() === 200) {
      this.token = null;
    }

    return response;
  }

  /**
   * Registra novo usuário
   * @param {object} userData - Dados do usuário
   */
  async register(userData) {
    return await this.post(`${this.endpoint}/register`, userData);
  }

  /**
   * Solicita recuperação de senha
   * @param {string} email - Email do usuário
   */
  async forgotPassword(email) {
    return await this.post(`${this.endpoint}/forgot-password`, { email });
  }

  /**
   * Redefine senha
   * @param {string} token - Token de recuperação
   * @param {string} newPassword - Nova senha
   */
  async resetPassword(token, newPassword) {
    return await this.post(`${this.endpoint}/reset-password`, {
      token,
      password: newPassword,
    });
  }

  /**
   * Atualiza token (refresh)
   */
  async refreshToken() {
    const response = await this.post(
      `${this.endpoint}/refresh`,
      {},
      { token: this.token }
    );

    if (response.status() === 200) {
      const json = await this.getJson(response);
      this.token = json.token;
    }

    return response;
  }

  /**
   * Verifica se token é válido
   */
  async verifyToken() {
    return await this.get(`${this.endpoint}/verify`, { token: this.token });
  }

  /**
   * Obtém dados do usuário logado
   */
  async me() {
    return await this.get(`${this.endpoint}/me`, { token: this.token });
  }

  /**
   * Altera senha do usuário logado
   * @param {string} currentPassword - Senha atual
   * @param {string} newPassword - Nova senha
   */
  async changePassword(currentPassword, newPassword) {
    return await this.post(
      `${this.endpoint}/change-password`,
      {
        currentPassword,
        newPassword,
      },
      { token: this.token }
    );
  }

  /**
   * Retorna token atual
   */
  getToken() {
    return this.token;
  }

  /**
   * Define token manualmente
   * @param {string} token - Token de autenticação
   */
  setToken(token) {
    this.token = token;
  }

  /**
   * Valida estrutura de resposta de login
   * @param {object} response - Resposta do login
   */
  validateLoginResponse(response) {
    const requiredFields = ['token', 'user'];
    return this.validateJsonStructure(response, requiredFields);
  }
}

module.exports = AuthApi;
