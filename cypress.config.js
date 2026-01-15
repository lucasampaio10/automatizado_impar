const { defineConfig } = require('cypress');
require('dotenv').config();

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://example.com',
    viewportWidth: 1920,
    viewportHeight: 1080,
    defaultCommandTimeout: 10000,
    requestTimeout: 10000,
    responseTimeout: 30000,
    video: true,
    screenshotOnRunFailure: true,
    chromeWebSecurity: false,

    specPattern: 'cypress/e2e/**/*.cy.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js',
    fixturesFolder: 'cypress/fixtures',

    retries: {
      runMode: 2,
      openMode: 0,
    },

    env: {
      apiUrl: 'https://api.example.com',
      environment: 'dev',
      BASE_CE_PROD_URL: process.env.CYPRESS_BASE_CE_PROD_URL,
      BASE_CE_HMH_URL: process.env.CYPRESS_BASE_CE_HMH_URL,
      BASE_PVH_PROD_URL: process.env.CYPRESS_BASE_PVH_PROD_URL,
      BASE_PVH_HMH_URL: process.env.CYPRESS_BASE_PVH_HMH_URL,
      PORTAL_HML_MAGISTTER_URL: process.env.CYPRESS_PORTAL_HML_MAGISTTER_URL,
      PORTAL_PROD_MAGISTTER_URL: process.env.CYPRESS_PORTAL_PROD_MAGISTTER_URL, 
    },

    setupNodeEvents(on, config) {
      // Implementar eventos do Node aqui
      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
      });

      return config;
    },
  },
});
