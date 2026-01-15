/**
 * Configuração principal do WebdriverIO com Appium
 */
require('dotenv').config();

exports.config = {
  runner: 'local',
  port: 4723,
  path: '/wd/hub',

  specs: ['../tests/**/*.spec.js'],
  exclude: [],

  maxInstances: 1,

  capabilities: [
    {
      platformName: 'Android',
      'appium:deviceName': process.env.ANDROID_DEVICE || 'emulator-5554',
      'appium:platformVersion': process.env.ANDROID_VERSION || '13.0',
      'appium:automationName': 'UiAutomator2',
      'appium:app': process.env.ANDROID_APP_PATH || './apps/app-debug.apk',
      'appium:appPackage': process.env.APP_PACKAGE || 'com.example.app',
      'appium:appActivity': process.env.APP_ACTIVITY || '.MainActivity',
      'appium:noReset': false,
      'appium:fullReset': false,
      'appium:newCommandTimeout': 240,
    },
  ],

  logLevel: 'info',
  bail: 0,
  waitforTimeout: 30000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  services: ['appium'],

  framework: 'mocha',
  mochaOpts: {
    ui: 'bdd',
    timeout: 120000,
  },

  reporters: [
    'spec',
    [
      'allure',
      {
        outputDir: 'allure-results',
        disableWebdriverStepsReporting: true,
        disableWebdriverScreenshotsReporting: false,
      },
    ],
  ],

  // Hooks
  onPrepare: function (config, capabilities) {
    console.log('Iniciando testes mobile...');
  },

  beforeSession: function (config, capabilities, specs) {
    console.log('Preparando sessão...');
  },

  before: function (capabilities, specs) {
    // Adiciona comandos customizados
    browser.addCommand('waitAndClick', async function (selector, timeout = 10000) {
      const element = await $(selector);
      await element.waitForDisplayed({ timeout });
      await element.click();
    });

    browser.addCommand('waitAndType', async function (selector, text, timeout = 10000) {
      const element = await $(selector);
      await element.waitForDisplayed({ timeout });
      await element.setValue(text);
    });
  },

  afterTest: async function (test, context, { error, result, duration, passed, retries }) {
    if (!passed) {
      await browser.takeScreenshot();
    }
  },

  after: function (result, capabilities, specs) {
    console.log('Testes finalizados.');
  },

  onComplete: function (exitCode, config, capabilities, results) {
    console.log(`Execução completa. Exit code: ${exitCode}`);
  },
};
