// cypress/support/commands.js - Custom Cypress commands

// Command to login
Cypress.Commands.add('login', (email, password) => {
  cy.visit('/');
  cy.get('input[name="email"]').type(email);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
});

// Command to register
Cypress.Commands.add('register', (username, email, password) => {
  cy.visit('/register');
  cy.get('input[name="username"]').type(username);
  cy.get('input[name="email"]').type(email);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
});

// Command to create a post
Cypress.Commands.add('createPost', (title, content) => {
  cy.get('button').contains('New Post').click();
  cy.get('input[name="title"]').type(title);
  cy.get('textarea[name="content"]').type(content);
  cy.get('button[type="submit"]').click();
});

// Command to setup API intercepts
Cypress.Commands.add('interceptAPI', () => {
  cy.intercept('POST', '/api/auth/login').as('login');
  cy.intercept('POST', '/api/auth/register').as('register');
  cy.intercept('GET', '/api/posts').as('getPosts');
  cy.intercept('POST', '/api/posts').as('createPost');
  cy.intercept('PUT', '/api/posts/*').as('updatePost');
  cy.intercept('DELETE', '/api/posts/*').as('deletePost');
});
