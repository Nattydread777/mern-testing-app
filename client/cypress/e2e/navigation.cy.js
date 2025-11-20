// cypress/e2e/navigation.cy.js - E2E tests for navigation and routing

describe('Navigation', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.interceptAPI();
  });

  it('should display the application header', () => {
    cy.get('.app-header').should('be.visible');
    cy.contains('MERN Testing App').should('be.visible');
  });

  it('should show login form for unauthenticated users', () => {
    cy.get('h2').contains('Login').should('be.visible');
  });

  it('should navigate through the application after login', () => {
    // Mock successful login
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          user: {
            _id: '1',
            username: 'testuser',
            email: 'test@example.com',
          },
          token: 'mock-token',
        },
      },
    });

    cy.intercept('GET', '/api/posts', {
      statusCode: 200,
      body: {
        success: true,
        data: [],
      },
    });

    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();

    cy.contains('Recent Posts').should('be.visible');
  });

  it('should persist user session across page refreshes', () => {
    // Mock successful login
    cy.intercept('POST', '/api/auth/login', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          user: {
            _id: '1',
            username: 'testuser',
            email: 'test@example.com',
          },
          token: 'mock-token',
        },
      },
    });

    cy.intercept('GET', '/api/posts', {
      statusCode: 200,
      body: {
        success: true,
        data: [],
      },
    });

    cy.intercept('GET', '/api/auth/me', {
      statusCode: 200,
      body: {
        success: true,
        data: {
          _id: '1',
          username: 'testuser',
          email: 'test@example.com',
        },
      },
    });

    cy.get('input[name="email"]').type('test@example.com');
    cy.get('input[name="password"]').type('password123');
    cy.get('button[type="submit"]').click();

    cy.reload();

    // User should still be logged in after refresh
    cy.contains('Welcome, testuser!').should('be.visible');
  });
});
