// scripts/setupTestDb.js - Script to setup test database

const mongoose = require('mongoose');
const User = require('../src/models/User');
const Post = require('../src/models/Post');
require('dotenv').config();

const setupTestDb = async () => {
  try {
    const mongoUri = process.env.MONGO_TEST_URI || 'mongodb://localhost:27017/mern-testing-test';
    
    console.log('Connecting to test database...');
    await mongoose.connect(mongoUri);
    console.log('Connected to test database');

    // Clear existing data
    console.log('Clearing existing data...');
    await User.deleteMany({});
    await Post.deleteMany({});
    console.log('Data cleared');

    // Create test users
    console.log('Creating test users...');
    const testUser = await User.create({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123',
    });

    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log('Test users created');

    // Create test posts
    console.log('Creating test posts...');
    await Post.create([
      {
        title: 'First Test Post',
        content: 'This is the first test post content',
        author: testUser._id,
        slug: 'first-test-post',
        status: 'published',
      },
      {
        title: 'Second Test Post',
        content: 'This is the second test post content',
        author: adminUser._id,
        slug: 'second-test-post',
        status: 'published',
      },
      {
        title: 'Draft Post',
        content: 'This is a draft post',
        author: testUser._id,
        slug: 'draft-post',
        status: 'draft',
      },
    ]);
    console.log('Test posts created');

    console.log('\nTest database setup complete!');
    console.log('Test User:', { email: 'test@example.com', password: 'password123' });
    console.log('Admin User:', { email: 'admin@example.com', password: 'admin123' });

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Error setting up test database:', error);
    process.exit(1);
  }
};

setupTestDb();
