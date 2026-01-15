/**
 * BaseApi - Classe base para todas as APIs
 * Contém métodos comuns para requisições HTTP
 */
class BaseApi {
  constructor(request) {
    this.request = request;
    this.baseUrl = process.env.API_BASE_URL || 'https://api.example.com';
  }

  /**
   * Define headers padrão
   * @param {string} token - Token de autenticação (opcional)
   */
  getHeaders(token = null) {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    return headers;
  }

  /**
   * Requisição GET
   * @param {string} endpoint - Endpoint da API
   * @param {object} options - Opções adicionais
   */
  async get(endpoint, options = {}) {
    const response = await this.request.get(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(options.token),
      params: options.params,
    });
    return response;
  }

  /**
   * Requisição POST
   * @param {string} endpoint - Endpoint da API
   * @param {object} data - Dados a enviar
   * @param {object} options - Opções adicionais
   */
  async post(endpoint, data, options = {}) {
    const response = await this.request.post(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(options.token),
      data: data,
    });
    return response;
  }

  /**
   * Requisição PUT
   * @param {string} endpoint - Endpoint da API
   * @param {object} data - Dados a enviar
   * @param {object} options - Opções adicionais
   */
  async put(endpoint, data, options = {}) {
    const response = await this.request.put(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(options.token),
      data: data,
    });
    return response;
  }

  /**
   * Requisição PATCH
   * @param {string} endpoint - Endpoint da API
   * @param {object} data - Dados a enviar
   * @param {object} options - Opções adicionais
   */
  async patch(endpoint, data, options = {}) {
    const response = await this.request.patch(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(options.token),
      data: data,
    });
    return response;
  }

  /**
   * Requisição DELETE
   * @param {string} endpoint - Endpoint da API
   * @param {object} options - Opções adicionais
   */
  async delete(endpoint, options = {}) {
    const response = await this.request.delete(`${this.baseUrl}${endpoint}`, {
      headers: this.getHeaders(options.token),
    });
    return response;
  }

  /**
   * Valida status code da resposta
   * @param {object} response - Resposta da API
   * @param {number} expectedStatus - Status esperado
   */
  validateStatus(response, expectedStatus) {
    if (response.status() !== expectedStatus) {
      throw new Error(
        `Expected status ${expectedStatus}, but got ${response.status()}`
      );
    }
    return true;
  }

  /**
   * Obtém JSON da resposta
   * @param {object} response - Resposta da API
   */
  async getJson(response) {
    return await response.json();
  }

  /**
   * Valida estrutura do JSON
   * @param {object} json - JSON retornado
   * @param {array} requiredFields - Campos obrigatórios
   */
  validateJsonStructure(json, requiredFields) {
    for (const field of requiredFields) {
      if (!(field in json)) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
    return true;
  }
}

module.exports = BaseApi;
