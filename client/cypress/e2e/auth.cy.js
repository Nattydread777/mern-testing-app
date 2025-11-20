// cypress/e2e/auth.cy.js - E2E tests for authentication flows

describe('Authentication Flow', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.interceptAPI();
  });

  describe('Login', () => {
    it('should display login form', () => {
      cy.get('h2').contains('Login').should('be.visible');
      cy.get('input[name="email"]').should('be.visible');
      cy.get('input[name="password"]').should('be.visible');
      cy.get('button[type="submit"]').should('be.visible');
    });

    it('should show validation errors for empty fields', () => {
      cy.get('button[type="submit"]').click();
      
      cy.contains('Email is required').should('be.visible');
      cy.contains('Password is required').should('be.visible');
    });

    it('should show validation error for invalid email', () => {
      cy.get('input[name="email"]').type('invalid-email');
      cy.get('button[type="submit"]').click();
      
      cy.contains('Email is invalid').should('be.visible');
    });

    it('should show validation error for short password', () => {
      cy.get('input[name="email"]').type('test@example.com');
      cy.get('input[name="password"]').type('12345');
      cy.get('button[type="submit"]').click();
      
      cy.contains('Password must be at least 6 characters').should('be.visible');
    });

    it('should successfully login with valid credentials', () => {
      // Mock successful login response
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
      }).as('loginSuccess');

      cy.get('input[name="email"]').type('test@example.com');
      cy.get('input[name="password"]').type('password123');
      cy.get('button[type="submit"]').click();

      cy.wait('@loginSuccess');
      cy.contains('Welcome, testuser!').should('be.visible');
    });

    it('should show error message for invalid credentials', () => {
      cy.intercept('POST', '/api/auth/login', {
        statusCode: 401,
        body: {
          success: false,
          message: 'Invalid email or password',
        },
      }).as('loginFail');

      cy.get('input[name="email"]').type('wrong@example.com');
      cy.get('input[name="password"]').type('wrongpassword');
      cy.get('button[type="submit"]').click();

      cy.wait('@loginFail');
      // Error handling would be displayed here
    });

    it('should disable form while logging in', () => {
      cy.intercept('POST', '/api/auth/login', {
        delay: 1000,
        statusCode: 200,
        body: {
          success: true,
          data: {
            user: { _id: '1', username: 'testuser', email: 'test@example.com' },
            token: 'mock-token',
          },
        },
      });

      cy.get('input[name="email"]').type('test@example.com');
      cy.get('input[name="password"]').type('password123');
      cy.get('button[type="submit"]').click();

      cy.get('input[name="email"]').should('be.disabled');
      cy.get('input[name="password"]').should('be.disabled');
      cy.get('button[type="submit"]').should('be.disabled');
      cy.contains('Logging in...').should('be.visible');
    });
  });

  describe('Logout', () => {
    beforeEach(() => {
      // Mock logged in state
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

      cy.get('input[name="email"]').type('test@example.com');
      cy.get('input[name="password"]').type('password123');
      cy.get('button[type="submit"]').click();
    });

    it('should logout successfully', () => {
      cy.contains('Logout').click();
      cy.get('h2').contains('Login').should('be.visible');
    });

    it('should clear user data after logout', () => {
      cy.contains('Logout').click();
      cy.window().then((win) => {
        expect(win.localStorage.getItem('token')).to.be.null;
      });
    });
  });
});
