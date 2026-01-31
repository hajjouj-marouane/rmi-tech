import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    // URL de ton frontend Angular
    baseUrl: 'http://localhost:4200',

    // setupNodeEvents sert si tu veux écouter certains événements
    setupNodeEvents(on, config) {
      // tu peux ajouter ici des plugins ou events si nécessaire
    },

    // Répertoire où sont stockés tes tests
    specPattern: 'cypress/e2e/**/*.cy.{js,ts}',

    // Timeout global pour les commandes
    defaultCommandTimeout: 8000,

    // Timeout global pour les requêtes API
    requestTimeout: 10000,

    // Garder les vidéos des tests
    video: true,

    // Garder les screenshots des échecs
    screenshotsFolder: 'cypress/screenshots',
  },
})
