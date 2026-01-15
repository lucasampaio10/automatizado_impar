/**
 * Configuração específica para iOS
 */
const { config } = require('./wdio.conf');

exports.config = {
  ...config,

  capabilities: [
    {
      platformName: 'iOS',
      'appium:deviceName': process.env.IOS_DEVICE || 'iPhone 14',
      'appium:platformVersion': process.env.IOS_VERSION || '16.0',
      'appium:automationName': 'XCUITest',
      'appium:app': process.env.IOS_APP_PATH || './apps/app.app',
      'appium:bundleId': process.env.BUNDLE_ID || 'com.example.app',
      'appium:noReset': false,
      'appium:fullReset': false,
      'appium:newCommandTimeout': 240,
      'appium:useNewWDA': false,
      'appium:wdaStartupRetries': 3,
      'appium:wdaStartupRetryInterval': 20000,
    },
  ],
};
