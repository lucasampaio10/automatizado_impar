/**
 * Configuração específica para Android
 */
const { config } = require('./wdio.conf');

exports.config = {
  ...config,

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
      'appium:autoGrantPermissions': true,
      'appium:ignoreHiddenApiPolicyError': true,
    },
  ],
};
