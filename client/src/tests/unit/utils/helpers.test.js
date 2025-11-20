// tests/unit/utils/helpers.test.js - Unit tests for helper utilities

import {
  formatDate,
  truncateText,
  debounce,
  isValidEmail,
  generateSlug,
} from '../../../utils/helpers';

describe('Helper Utilities', () => {
  describe('formatDate', () => {
    it('formats date correctly', () => {
      const date = new Date('2024-01-15T00:00:00.000Z');
      const formatted = formatDate(date);
      
      expect(formatted).toContain('January');
      expect(formatted).toContain('15');
      expect(formatted).toContain('2024');
    });

    it('handles string dates', () => {
      const formatted = formatDate('2024-01-15');
      
      expect(formatted).toContain('January');
    });

    it('returns empty string for null or undefined', () => {
      expect(formatDate(null)).toBe('');
      expect(formatDate(undefined)).toBe('');
    });
  });

  describe('truncateText', () => {
    it('truncates text longer than maxLength', () => {
      const text = 'This is a very long text that needs to be truncated';
      const truncated = truncateText(text, 20);
      
      expect(truncated).toBe('This is a very long ...');
      expect(truncated.length).toBe(23); // 20 + '...'
    });

    it('does not truncate text shorter than maxLength', () => {
      const text = 'Short text';
      const truncated = truncateText(text, 20);
      
      expect(truncated).toBe('Short text');
    });

    it('uses default maxLength of 100', () => {
      const text = 'A'.repeat(150);
      const truncated = truncateText(text);
      
      expect(truncated.length).toBe(103); // 100 + '...'
    });

    it('handles null or undefined text', () => {
      expect(truncateText(null)).toBeUndefined();
      expect(truncateText(undefined)).toBeUndefined();
    });
  });

  describe('debounce', () => {
    jest.useFakeTimers();

    it('debounces function calls', () => {
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn();
      debouncedFn();
      debouncedFn();

      expect(mockFn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(300);

      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    it('passes arguments to debounced function', () => {
      const mockFn = jest.fn();
      const debouncedFn = debounce(mockFn, 300);

      debouncedFn('arg1', 'arg2');

      jest.advanceTimersByTime(300);

      expect(mockFn).toHaveBeenCalledWith('arg1', 'arg2');
    });

    afterAll(() => {
      jest.useRealTimers();
    });
  });

  describe('isValidEmail', () => {
    it('returns true for valid emails', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
      expect(isValidEmail('user+tag@example.com')).toBe(true);
    });

    it('returns false for invalid emails', () => {
      expect(isValidEmail('invalid')).toBe(false);
      expect(isValidEmail('invalid@')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('test@.com')).toBe(false);
    });
  });

  describe('generateSlug', () => {
    it('generates slug from text', () => {
      expect(generateSlug('Hello World')).toBe('hello-world');
      expect(generateSlug('This is a Test')).toBe('this-is-a-test');
    });

    it('removes special characters', () => {
      expect(generateSlug('Hello! @World#')).toBe('hello-world');
      expect(generateSlug('Test & Example')).toBe('test-example');
    });

    it('replaces multiple spaces with single dash', () => {
      expect(generateSlug('Hello    World')).toBe('hello-world');
    });

    it('removes leading and trailing dashes', () => {
      expect(generateSlug('  Hello World  ')).toBe('hello-world');
    });

    it('handles empty string', () => {
      expect(generateSlug('')).toBe('');
    });
  });
});
