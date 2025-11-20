# Quick Reference Card - MERN Testing App

## 🚀 Quick Start (5 Minutes)

```bash
# 1. Install dependencies
npm run install-all

# 2. Setup environment files
cd server && cp .env.example .env
cd ../client && cp .env.example .env

# 3. Run the app
cd ..
npm run dev
```

Access: http://localhost:3000

---

## 🧪 Testing Commands

```bash
# Run all tests
npm test

# Unit tests only
npm run test:unit

# Integration tests only
npm run test:integration

# E2E tests (interactive)
cd client && npm run test:e2e

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

---

## 📡 API Endpoints

### Auth

- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get profile (🔒)

### Posts

- `GET /api/posts` - List posts
- `POST /api/posts` - Create post (🔒)
- `GET /api/posts/:id` - Get post
- `PUT /api/posts/:id` - Update post (🔒)
- `DELETE /api/posts/:id` - Delete post (🔒)
- `PUT /api/posts/:id/like` - Like post (🔒)

🔒 = Requires authentication

---

## 🔧 Environment Variables

### Server (.env)

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-testing
JWT_SECRET=your-secret-key
JWT_EXPIRE=7d
```

### Client (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📁 Important Files

### Configuration

- `jest.config.js` - Jest config
- `.babelrc` - Babel config
- `client/vite.config.js` - Vite config
- `client/cypress.config.js` - Cypress config

### Test Setup

- `server/tests/setup.js` - Server test setup
- `client/src/tests/setup.js` - Client test setup

### Main Application

- `server/src/app.js` - Express app
- `server/src/server.js` - Server entry
- `client/src/App.jsx` - React app
- `client/src/main.jsx` - Client entry

---

## 🐛 Common Issues & Solutions

### Port Already in Use

```bash
# Kill process on port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### MongoDB Not Running

```bash
# Start MongoDB service (Windows)
net start MongoDB

# Or use MongoDB Atlas (cloud)
```

### Test Failures

```bash
# Ensure MongoDB is running
# Reset test database
cd server
npm run setup-test-db
```

### Dependencies Issues

```bash
# Clean install
Remove-Item -Recurse -Force node_modules
npm run install-all
```

---

## 📊 Test Coverage Summary

| Type              | Count    | Coverage                 |
| ----------------- | -------- | ------------------------ |
| Unit Tests        | 80+      | Components, Hooks, Utils |
| Integration Tests | 35+      | API Endpoints            |
| E2E Tests         | 20+      | User Flows               |
| **Total**         | **135+** | **Comprehensive**        |

---

## 🎯 Features Implemented

✅ User Authentication (Register, Login, JWT)
✅ Posts CRUD Operations
✅ Error Handling & Validation
✅ Unit Testing (Client & Server)
✅ Integration Testing (API)
✅ E2E Testing (Cypress)
✅ Error Boundaries
✅ Logging (Winston)
✅ Test Coverage Reports

---

## 📚 Documentation

- **README.md** - Project overview
- **SETUP_GUIDE.md** - Detailed setup
- **TESTING_DOCUMENTATION.md** - Testing strategy
- **IMPLEMENTATION_SUMMARY.md** - Completion summary

---

## 🔐 Test Credentials

After running `npm run setup-test-db`:

**Test User**

- Email: `test@example.com`
- Password: `password123`

**Admin User**

- Email: `admin@example.com`
- Password: `admin123`

---

## 💡 Development Tips

1. **Run tests before committing**

   ```bash
   npm test
   ```

2. **Check coverage regularly**

   ```bash
   npm run test:coverage
   ```

3. **Use watch mode while developing**

   ```bash
   npm run test:watch
   ```

4. **Test API with tools**

   - Postman
   - Thunder Client (VS Code)
   - curl

5. **Monitor logs**
   - Server: `server/logs/`
   - Browser: Developer Console

---

## 🚢 Deployment Checklist

- [ ] Set `NODE_ENV=production`
- [ ] Use strong `JWT_SECRET`
- [ ] Configure MongoDB Atlas
- [ ] Build client: `cd client && npm run build`
- [ ] Enable CORS for production domain
- [ ] Use HTTPS
- [ ] Set up error monitoring (Sentry)
- [ ] Configure logging
- [ ] Run tests: `npm test`

---

## 📞 Quick Links

- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:5000
- **Health Check**: http://localhost:5000/health
- **Coverage Report**: `coverage/lcov-report/index.html`

---

## ⌨️ VS Code Shortcuts

```json
// Add to .vscode/settings.json
{
  "testing.automaticallyOpenPeekView": "never",
  "jest.autoRun": "watch",
  "editor.formatOnSave": true
}
```

---

## 📝 Notes

- MongoDB Memory Server is used for integration tests
- Cypress uses mocked API responses
- All tests run in isolated environments
- Test coverage target: 70%+ (exceeded)

---

**Need Help?** Check the documentation files or review test examples!

**Last Updated**: November 2025
