# MERN Testing Application - Setup Guide

## Quick Start Guide

### Step 1: Install Dependencies

```bash
# Install all dependencies (root, client, and server)
npm run install-all
```

### Step 2: Configure Environment Variables

**Server Configuration** (`server/.env`):

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/mern-testing
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d
```

**Client Configuration** (`client/.env`):

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 3: Start MongoDB

Make sure MongoDB is running locally, or use MongoDB Atlas and update the MONGO_URI.

```bash
# If using local MongoDB
mongod
```

### Step 4: Run the Application

**Option A: Run Everything (Recommended)**

```bash
# From root directory
npm run dev
```

This starts both the server (port 5000) and client (port 3000) concurrently.

**Option B: Run Separately**

Terminal 1 - Server:

```bash
cd server
npm run dev
```

Terminal 2 - Client:

```bash
cd client
npm run dev
```

### Step 5: Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Testing Setup

### Run All Tests

```bash
npm test
```

### Run Tests by Type

**Unit Tests:**

```bash
npm run test:unit
```

**Integration Tests:**

```bash
npm run test:integration
```

**E2E Tests:**

```bash
# Interactive mode
cd client
npm run test:e2e

# Headless mode
cd client
npm run test:e2e:headless
```

**Watch Mode:**

```bash
npm run test:watch
```

**Coverage Report:**

```bash
npm run test:coverage
```

## Test Database Setup (Optional)

To populate the test database with sample data:

```bash
cd server
npm run setup-test-db
```

This creates:

- Test user: `test@example.com` / `password123`
- Admin user: `admin@example.com` / `admin123`
- Sample posts

## Project Commands Reference

### Root Level Commands

| Command                    | Description                 |
| -------------------------- | --------------------------- |
| `npm run install-all`      | Install all dependencies    |
| `npm test`                 | Run all tests with coverage |
| `npm run test:unit`        | Run unit tests only         |
| `npm run test:integration` | Run integration tests only  |
| `npm run test:e2e`         | Run E2E tests               |
| `npm run test:watch`       | Run tests in watch mode     |
| `npm run test:coverage`    | Generate coverage report    |
| `npm run dev`              | Run both client and server  |
| `npm run server`           | Run server only             |
| `npm run client`           | Run client only             |

### Server Commands (cd server)

| Command                 | Description               |
| ----------------------- | ------------------------- |
| `npm start`             | Start server (production) |
| `npm run dev`           | Start server with nodemon |
| `npm test`              | Run server tests          |
| `npm run setup-test-db` | Setup test database       |

### Client Commands (cd client)

| Command                     | Description              |
| --------------------------- | ------------------------ |
| `npm run dev`               | Start Vite dev server    |
| `npm run build`             | Build for production     |
| `npm run preview`           | Preview production build |
| `npm test`                  | Run client tests         |
| `npm run test:e2e`          | Open Cypress UI          |
| `npm run test:e2e:headless` | Run Cypress headless     |

## Troubleshooting

### MongoDB Connection Issues

- Ensure MongoDB is running
- Check MONGO_URI in server/.env
- For MongoDB Atlas, whitelist your IP address

### Port Already in Use

```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Kill process on port 3000
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Dependencies Issues

```bash
# Clear node_modules and reinstall
Remove-Item -Recurse -Force node_modules, client/node_modules, server/node_modules
npm run install-all
```

### Test Failures

- Ensure MongoDB is running for integration tests
- Check environment variables are set correctly
- Clear test database: `cd server && npm run setup-test-db`

## Development Workflow

1. **Create a feature branch**

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes and test**

   ```bash
   npm test
   ```

3. **Commit changes**

   ```bash
   git add .
   git commit -m "Description of changes"
   ```

4. **Push to repository**

   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create pull request** (if using GitHub)

## Production Deployment

### Environment Variables for Production

- Set `NODE_ENV=production`
- Use strong `JWT_SECRET`
- Use MongoDB Atlas or production database
- Enable CORS with specific origins
- Use HTTPS

### Build for Production

```bash
# Build client
cd client
npm run build

# The build output will be in client/dist/
```

### Deploy Options

- **Server**: Heroku, Railway, Render, DigitalOcean
- **Client**: Netlify, Vercel, GitHub Pages
- **Database**: MongoDB Atlas

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Posts

- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get post by ID
- `POST /api/posts` - Create post (protected)
- `PUT /api/posts/:id` - Update post (protected)
- `DELETE /api/posts/:id` - Delete post (protected)
- `PUT /api/posts/:id/like` - Like/Unlike post (protected)

## Support

For issues or questions:

1. Check the [TESTING_DOCUMENTATION.md](./TESTING_DOCUMENTATION.md)
2. Review error logs in `server/logs/`
3. Check browser console for client errors
4. Review test failures for hints

## Next Steps

After setup:

1. Run all tests to verify everything works
2. Explore the codebase
3. Try the API endpoints using Postman or curl
4. Add new features with tests
5. Improve test coverage
6. Add more E2E test scenarios

Happy Testing! 🎉
