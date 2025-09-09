const User = require('../models/User');

describe('User Model', () => {
  test('should create a user', () => {
    const user = new User(1, 'john_doe', 'john@example.com');
    expect(user.username).toBe('john_doe');
  });

  test('should validate user data', () => {
    const user = new User(1, 'john_doe', 'john@example.com');
    expect(user.validate()).toBe(true);
  });
});

