const { isEmail, isValidId, isEmpty } = require('../utils/validation');

describe('Validation Utilities', () => {
  test('should validate email addresses', () => {
    expect(isEmail('test@example.com')).toBe(true);
    expect(isEmail('invalid')).toBe(false);
  });

  test('should validate IDs', () => {
    expect(isValidId(123)).toBe(true);
    expect(isValidId(-1)).toBe(false);
    expect(isValidId(0)).toBe(false);
  });

  test('should check for empty values', () => {
    expect(isEmpty(null)).toBe(true);
    expect(isEmpty('')).toBe(true);
    expect(isEmpty('value')).toBe(false);
  });
});

