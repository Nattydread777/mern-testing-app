// cypress/support/e2e.js - Cypress support file

// Import commands
import './commands';

// Prevent Cypress from failing on uncaught exceptions
Cypress.on('uncaught:exception', (err, runnable) => {
  // returning false here prevents Cypress from failing the test
  return false;
});

// Custom before hooks
beforeEach(() => {
  // Clear localStorage before each test
  cy.clearLocalStorage();
});
