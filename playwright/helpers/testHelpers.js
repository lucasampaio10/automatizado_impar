/**
 * Helpers para testes de API com Playwright
 */

/**
 * Gera email único para testes
 * @returns {string} Email único
 */
function generateUniqueEmail() {
  return `test_${Date.now()}_${Math.random().toString(36).substring(7)}@teste.com`;
}

/**
 * Gera dados de usuário aleatório
 * @returns {object} Dados do usuário
 */
function generateRandomUser() {
  return {
    email: generateUniqueEmail(),
    name: `Usuário Teste ${Date.now()}`,
    password: 'Senha123!',
    phone: `(11) 9${Math.floor(Math.random() * 90000000 + 10000000)}`,
  };
}

/**
 * Espera por um tempo específico
 * @param {number} ms - Milissegundos
 */
async function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Valida formato de email
 * @param {string} email - Email a validar
 * @returns {boolean} Se é válido
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Valida formato de UUID
 * @param {string} uuid - UUID a validar
 * @returns {boolean} Se é válido
 */
function isValidUUID(uuid) {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

/**
 * Valida formato de data ISO
 * @param {string} date - Data a validar
 * @returns {boolean} Se é válido
 */
function isValidISODate(date) {
  const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z?$/;
  return isoDateRegex.test(date) && !isNaN(Date.parse(date));
}

/**
 * Compara objetos ignorando campos específicos
 * @param {object} obj1 - Primeiro objeto
 * @param {object} obj2 - Segundo objeto
 * @param {array} ignoreFields - Campos a ignorar
 * @returns {boolean} Se são iguais
 */
function compareObjects(obj1, obj2, ignoreFields = []) {
  const filtered1 = { ...obj1 };
  const filtered2 = { ...obj2 };

  ignoreFields.forEach((field) => {
    delete filtered1[field];
    delete filtered2[field];
  });

  return JSON.stringify(filtered1) === JSON.stringify(filtered2);
}

/**
 * Extrai headers de resposta específicos
 * @param {object} response - Resposta do Playwright
 * @param {array} headerNames - Nomes dos headers
 * @returns {object} Headers extraídos
 */
function extractHeaders(response, headerNames) {
  const headers = response.headers();
  const extracted = {};

  headerNames.forEach((name) => {
    if (headers[name.toLowerCase()]) {
      extracted[name] = headers[name.toLowerCase()];
    }
  });

  return extracted;
}

/**
 * Mede tempo de execução de uma função async
 * @param {function} fn - Função a executar
 * @returns {object} Resultado e tempo
 */
async function measureTime(fn) {
  const start = Date.now();
  const result = await fn();
  const duration = Date.now() - start;

  return { result, duration };
}

/**
 * Retry de função com backoff exponencial
 * @param {function} fn - Função a executar
 * @param {number} maxRetries - Máximo de tentativas
 * @param {number} initialDelay - Delay inicial em ms
 */
async function retryWithBackoff(fn, maxRetries = 3, initialDelay = 1000) {
  let lastError;

  for (let i = 0; i < maxRetries; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      if (i < maxRetries - 1) {
        await wait(initialDelay * Math.pow(2, i));
      }
    }
  }

  throw lastError;
}

module.exports = {
  generateUniqueEmail,
  generateRandomUser,
  wait,
  isValidEmail,
  isValidUUID,
  isValidISODate,
  compareObjects,
  extractHeaders,
  measureTime,
  retryWithBackoff,
};
