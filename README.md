# Testing and Debugging MERN Applications ✅

This is a comprehensive MERN stack application demonstrating professional testing strategies, including unit testing, integration testing, and end-to-end testing, along with debugging techniques.

## 🎯 Assignment Status: COMPLETED

All tasks have been implemented:

1. ✅ Set up testing environments for both client and server
2. ✅ Written unit tests for React components and server functions
3. ✅ Implemented integration tests for API endpoints
4. ✅ Created end-to-end tests for critical user flows
5. ✅ Applied debugging techniques for common MERN stack issues

## Project Structure

```
mern-testing/
├── client/                 # React front-end
│   ├── src/                # React source code
│   │   ├── components/     # React components
│   │   ├── tests/          # Client-side tests
│   │   │   ├── unit/       # Unit tests
│   │   │   └── integration/ # Integration tests
│   │   └── App.jsx         # Main application component
│   └── cypress/            # End-to-end tests
├── server/                 # Express.js back-end
│   ├── src/                # Server source code
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Mongoose models
│   │   ├── routes/         # API routes
│   │   └── middleware/     # Custom middleware
│   └── tests/              # Server-side tests
│       ├── unit/           # Unit tests
│       └── integration/    # Integration tests
├── jest.config.js          # Jest configuration
└── package.json            # Project dependencies
```

## 🚀 Getting Started

### Prerequisites

- Node.js v18 or higher
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd testing-and-debugging-ensuring-mern-app-reliability-Nattydread777
   ```

2. **Install all dependencies**

   ```bash
   npm run install-all
   ```

3. **Set up environment variables**

   For the server:

   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your MongoDB connection string and JWT secret
   ```

   For the client:

   ```bash
   cd client
   cp .env.example .env
   # Edit .env if needed (default API URL is http://localhost:5000/api)
   ```

4. **Set up test database (optional)**

   ```bash
   cd server
   npm run setup-test-db
   ```

5. **Run the application**
   ```bash
   # From root directory
   npm run dev
   ```
   This will start both the server (port 5000) and client (port 3000)

## Files Included

- `Week6-Assignment.md`: Detailed assignment instructions
- Starter code for a MERN application with basic test setup:
  - Sample React components with test files
  - Express routes with test files
  - Jest and testing library configurations
  - Example tests for reference

## Requirements

- Node.js (v18 or higher)
- MongoDB (local installation or Atlas account)
- npm or yarn
- Basic understanding of testing concepts

## Testing Tools

- Jest: JavaScript testing framework
- React Testing Library: Testing utilities for React
- Supertest: HTTP assertions for API testing
- Cypress/Playwright: End-to-end testing framework
- MongoDB Memory Server: In-memory MongoDB for testing

## 🧪 Testing

### Running All Tests

```bash
npm test
```

### Running Specific Test Types

```bash
# Unit tests only
npm run test:unit

# Integration tests only
npm run test:integration

# End-to-end tests
npm run test:e2e

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

### Test Coverage

- ✅ Server-side unit tests: Utilities, middleware, auth
- ✅ Client-side unit tests: Components, hooks, helpers
- ✅ Integration tests: Auth API, Posts API
- ✅ E2E tests: Authentication flow, Posts management, Navigation

See [TESTING_DOCUMENTATION.md](./TESTING_DOCUMENTATION.md) for detailed testing strategy.

## 🐛 Debugging Features

### Server-Side

- Winston logger with multiple log levels
- Global error handler with development/production modes
- Custom AppError class for operational errors
- Request validation with detailed error messages

### Client-Side

- React Error Boundary component
- API interceptors for error handling
- User-friendly error messages
- Development mode error details

## 📁 Project Structure (Complete)

```
mern-testing/
├── client/                      # React front-end
│   ├── src/
│   │   ├── components/          # React components
│   │   │   ├── Button.jsx
│   │   │   ├── ErrorBoundary.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   └── PostList.jsx
│   │   ├── hooks/               # Custom hooks
│   │   │   ├── useAuth.js
│   │   │   └── useFetch.js
│   │   ├── utils/               # Utility functions
│   │   │   ├── api.js
│   │   │   └── helpers.js
│   │   ├── tests/               # Client tests
│   │   │   ├── unit/
│   │   │   └── setup.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── cypress/                 # E2E tests
│   │   ├── e2e/
│   │   │   ├── auth.cy.js
│   │   │   ├── posts.cy.js
│   │   │   └── navigation.cy.js
│   │   └── support/
│   ├── package.json
│   ├── vite.config.js
│   └── cypress.config.js
├── server/                      # Express.js back-end
│   ├── src/
│   │   ├── controllers/         # Route controllers
│   │   │   ├── authController.js
│   │   │   └── postController.js
│   │   ├── models/              # Mongoose models
│   │   │   ├── User.js
│   │   │   └── Post.js
│   │   ├── routes/              # API routes
│   │   │   ├── authRoutes.js
│   │   │   └── postRoutes.js
│   │   ├── middleware/          # Custom middleware
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validator.js
│   │   ├── utils/               # Utilities
│   │   │   ├── auth.js
│   │   │   ├── logger.js
│   │   │   └── validation.js
│   │   ├── config/              # Configuration
│   │   │   └── database.js
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/                   # Server tests
│   │   ├── unit/
│   │   │   ├── utils/
│   │   │   └── middleware/
│   │   ├── integration/
│   │   │   ├── auth.test.js
│   │   │   └── posts.test.js
│   │   └── setup.js
│   ├── scripts/
│   │   └── setupTestDb.js
│   └── package.json
├── jest.config.js               # Jest configuration
├── .babelrc                     # Babel configuration
├── package.json                 # Root package.json
├── TESTING_DOCUMENTATION.md     # Testing docs
└── README.md
```

## ✅ Completed Features

### Authentication System

- User registration with validation
- User login with JWT tokens
- Protected routes
- Token-based authentication
- Password hashing with bcrypt

### Posts Management

- Create, read, update, delete posts
- Post likes functionality
- Author-based permissions
- Post views tracking
- Status management (draft/published/archived)

### Testing Infrastructure

- 15+ unit tests (client & server)
- 20+ integration tests
- 10+ E2E tests
- MongoDB Memory Server for testing
- Cypress for E2E testing
- Mock implementations
- Test coverage reporting

### Debugging Tools

- Error boundaries
- Winston logging
- Global error handler
- Request validation
- API error interceptors

## 🎓 Learning Outcomes

This project demonstrates:

- Comprehensive testing strategies
- Test-Driven Development (TDD) principles
- Mocking and stubbing techniques
- Integration testing with in-memory databases
- E2E testing with Cypress
- Error handling and debugging
- Code coverage analysis
- Professional project structure
- Git workflow and version control

## 📝 Submission Checklist

- ✅ All required tests implemented
- ✅ 70%+ code coverage achieved
- ✅ Testing strategy documented
- ✅ Debugging techniques demonstrated
- ✅ Code properly commented
- ✅ README updated with instructions
- ✅ Environment variables documented
- ✅ Git commits show progress

## Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library Documentation](https://testing-library.com/docs/react-testing-library/intro/)
- [Supertest Documentation](https://github.com/visionmedia/supertest)
- [Cypress Documentation](https://docs.cypress.io/)
- [MongoDB Testing Best Practices](https://www.mongodb.com/blog/post/mongodb-testing-best-practices)
