// tests/unit/middleware/errorHandler.test.js - Unit tests for error handler middleware

const {
  errorHandler,
  notFound,
  AppError,
} = require('../../../src/middleware/errorHandler');

describe('Error Handler Middleware', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      originalUrl: '/api/test',
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    process.env.NODE_ENV = 'development';
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('AppError class', () => {
    it('should create an operational error', () => {
      const error = new AppError('Test error', 400);

      expect(error.message).toBe('Test error');
      expect(error.statusCode).toBe(400);
      expect(error.status).toBe('fail');
      expect(error.isOperational).toBe(true);
    });

    it('should set status to error for 5xx codes', () => {
      const error = new AppError('Server error', 500);

      expect(error.status).toBe('error');
    });
  });

  describe('notFound middleware', () => {
    it('should create a 404 error', () => {
      notFound(req, res, next);

      expect(next).toHaveBeenCalled();
      const error = next.mock.calls[0][0];
      expect(error).toBeInstanceOf(AppError);
      expect(error.statusCode).toBe(404);
      expect(error.message).toContain('/api/test');
    });
  });

  describe('errorHandler middleware', () => {
    it('should handle operational errors in development', () => {
      const error = new AppError('Test error', 400);
      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          status: 'fail',
          message: 'Test error',
        })
      );
    });

    it('should handle errors in production mode', () => {
      process.env.NODE_ENV = 'production';
      const error = new AppError('Test error', 400);
      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        status: 'fail',
        message: 'Test error',
      });
    });

    it('should handle non-operational errors in production', () => {
      process.env.NODE_ENV = 'production';
      const error = new Error('Unknown error');
      error.statusCode = 500;
      error.status = 'error';

      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        success: false,
        status: 'error',
        message: 'Something went wrong',
      });
    });

    it('should use default status code 500', () => {
      const error = new Error('Test error');
      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
    });
  });
});
