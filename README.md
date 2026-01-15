# Test Automation Framework

Framework completo de testes automatizados seguindo o padrão **Page Object Model (POM)**.

## Tecnologias

- **Cypress** - Testes Web E2E
- **Playwright** - Testes de API
- **Appium + WebdriverIO** - Testes Mobile (Android/iOS)

## Estrutura do Projeto

```
test-automation-framework/
├── cypress/                    # Testes Web
│   ├── e2e/                   # Arquivos de teste
│   ├── fixtures/              # Dados de teste
│   ├── pages/                 # Page Objects
│   │   ├── BasePage.js       # Classe base
│   │   ├── LoginPage.js      # Page de login
│   │   └── HomePage.js       # Page inicial
│   └── support/               # Comandos e configurações
├── playwright/                 # Testes de API
│   ├── api/                   # Classes de API
│   │   ├── BaseApi.js        # Classe base
│   │   ├── UsersApi.js       # API de usuários
│   │   └── AuthApi.js        # API de autenticação
│   ├── fixtures/              # Dados de teste
│   └── helpers/               # Utilitários
├── appium/                     # Testes Mobile
│   ├── config/                # Configurações WDIO
│   ├── pages/                 # Page Objects mobile
│   │   ├── BasePage.js       # Classe base
│   │   ├── LoginPage.js      # Page de login
│   │   └── HomePage.js       # Page inicial
│   ├── tests/                 # Arquivos de teste
│   └── helpers/               # Utilitários (gestos)
├── package.json
├── cypress.config.js
├── playwright.config.js
└── README.md
```

## Instalação

```bash
# Instalar dependências
npm install

# Instalar browsers do Playwright
npx playwright install
```

## Configuração

1. Copie `.env.example` para `.env`
2. Configure as variáveis de ambiente

```bash
cp .env.example .env
```

## Execução dos Testes

### Cypress (Web)

```bash
# Abrir modo interativo
npm run cypress:open

# Executar todos os testes
npm run cypress:run

# Executar com browser visível
npm run cypress:run:headed
```

### Playwright (API)

```bash
# Executar testes de API
npm run test:api

# Com browser visível
npm run test:api:headed

# Modo debug
npm run test:api:debug
```

### Appium (Mobile)

```bash
# Iniciar servidor Appium
npm run appium:start

# Executar testes (geral)
npm run test:mobile

# Apenas Android
npm run test:mobile:android

# Apenas iOS
npm run test:mobile:ios
```

## Page Object Model (POM)

### Estrutura

Cada página possui uma classe que encapsula:
- **Seletores** dos elementos
- **Métodos** para interações
- **Validações** de estado

### Exemplo Cypress

```javascript
const loginPage = require('../pages/LoginPage');

describe('Login', () => {
  it('deve fazer login com sucesso', () => {
    loginPage.visitLoginPage();
    loginPage.login('user@test.com', 'password');
    loginPage.verifySuccessMessage('Bem-vindo');
  });
});
```

### Exemplo Playwright (API)

```javascript
const { test, expect } = require('@playwright/test');
const UsersApi = require('./api/UsersApi');

test('deve listar usuários', async ({ request }) => {
  const usersApi = new UsersApi(request);
  const response = await usersApi.listUsers({ token: authToken });
  expect(response.status()).toBe(200);
});
```

### Exemplo Appium

```javascript
const loginPage = require('../pages/LoginPage');
const homePage = require('../pages/HomePage');

describe('Login Mobile', () => {
  it('deve fazer login com sucesso', async () => {
    await loginPage.login('user@test.com', 'password');
    await homePage.verifyOnHomeScreen();
  });
});
```

## Comandos Úteis

| Comando | Descrição |
|---------|-----------|
| `npm run cypress:open` | Abre Cypress interativo |
| `npm run cypress:run` | Executa testes Cypress |
| `npm run test:api` | Executa testes de API |
| `npm run test:mobile` | Executa testes mobile |
| `npm run appium:start` | Inicia servidor Appium |

## Relatórios

- **Cypress**: `cypress/screenshots/` e `cypress/videos/`
- **Playwright**: `playwright-report/`
- **Appium**: `allure-results/`

## Requisitos

- Node.js 18+
- Para mobile:
  - Android SDK (para Android)
  - Xcode (para iOS, apenas macOS)
  - Appium 2.x instalado globalmente

## Licença

MIT
