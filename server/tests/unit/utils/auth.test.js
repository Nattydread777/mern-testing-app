// tests/unit/utils/auth.test.js - Unit tests for auth utilities

const { generateToken, verifyToken, extractToken } = require('../../../src/utils/auth');
const jwt = require('jsonwebtoken');

describe('Auth Utilities', () => {
  const mockUser = {
    _id: '507f1f77bcf86cd799439011',
    username: 'testuser',
    email: 'test@example.com',
    role: 'user',
  };

  describe('generateToken', () => {
    it('should generate a valid JWT token', () => {
      const token = generateToken(mockUser);
      
      expect(token).toBeDefined();
      expect(typeof token).toBe('string');
      expect(token.split('.')).toHaveLength(3); // JWT has 3 parts
    });

    it('should include user information in token payload', () => {
      const token = generateToken(mockUser);
      const decoded = jwt.decode(token);
      
      expect(decoded.id).toBe(mockUser._id);
      expect(decoded.username).toBe(mockUser.username);
      expect(decoded.email).toBe(mockUser.email);
      expect(decoded.role).toBe(mockUser.role);
    });

    it('should include expiration in token', () => {
      const token = generateToken(mockUser);
      const decoded = jwt.decode(token);
      
      expect(decoded.exp).toBeDefined();
      expect(decoded.iat).toBeDefined();
    });
  });

  describe('verifyToken', () => {
    it('should verify a valid token', () => {
      const token = generateToken(mockUser);
      const decoded = verifyToken(token);
      
      expect(decoded.id).toBe(mockUser._id);
      expect(decoded.username).toBe(mockUser.username);
    });

    it('should throw error for invalid token', () => {
      expect(() => verifyToken('invalid-token')).toThrow('Invalid token');
    });

    it('should throw error for expired token', () => {
      const expiredToken = jwt.sign(
        { id: mockUser._id },
        process.env.JWT_SECRET || 'test-secret-key-change-in-production',
        { expiresIn: '-1s' }
      );
      
      expect(() => verifyToken(expiredToken)).toThrow();
    });
  });

  describe('extractToken', () => {
    it('should extract token from Bearer header', () => {
      const token = 'test-token-123';
      const req = {
        headers: {
          authorization: `Bearer ${token}`,
        },
      };
      
      expect(extractToken(req)).toBe(token);
    });

    it('should return null if no authorization header', () => {
      const req = { headers: {} };
      expect(extractToken(req)).toBeNull();
    });

    it('should return null if authorization header does not start with Bearer', () => {
      const req = {
        headers: {
          authorization: 'Basic some-token',
        },
      };
      
      expect(extractToken(req)).toBeNull();
    });
  });
});
