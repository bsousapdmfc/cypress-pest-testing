const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://pestphp.com/',
    viewportWidth: 1920,
    viewportHeight: 1080,
    supportFile: false,
    //browser: 'firefox',
    video: true,
  }
});