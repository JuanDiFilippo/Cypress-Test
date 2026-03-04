const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    specPattern: 'e2e/*.cy.js',
    baseUrl: 'http://zero.webappsecurity.com',
    supportFile: 'support/e2e.js'
  }
})
