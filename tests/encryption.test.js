const { encrypt, decrypt } = require('../utils/encryption');

describe('Encryption Utilities', () => {
  test('should encrypt and decrypt text', () => {
    const originalText = 'sensitive data';
    const encrypted = encrypt(originalText);
    const decrypted = decrypt(encrypted);
    
    expect(encrypted).not.toBe(originalText);
    expect(decrypted).toBe(originalText);
  });

  test('should produce different encrypted values for same input', () => {
    const text = 'data';
    const encrypted1 = encrypt(text);
    const encrypted2 = encrypt(text);
    
    expect(encrypted1).not.toBe(encrypted2);
  });
});

