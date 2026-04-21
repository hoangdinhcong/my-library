import { describe, it, expect, beforeAll } from 'vitest';

// Set env for testing — must be exactly 64 hex characters (32 bytes)
process.env.ENCRYPTION_KEY = 'a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6';

// Import after setting env so import.meta.env picks it up via process.env
const { encrypt, decrypt } = await import('../../src/lib/crypto');

describe('crypto', () => {
  it('encrypts and decrypts to original plaintext', () => {
    const original = 'sk-test-api-key-123456';
    const encrypted = encrypt(original);
    const decrypted = decrypt(encrypted);
    expect(decrypted).toBe(original);
  });

  it('different plaintexts produce different ciphertexts', () => {
    const enc1 = encrypt('key-one');
    const enc2 = encrypt('key-two');
    expect(enc1).not.toBe(enc2);
  });

  it('same plaintext produces different ciphertexts (random IV)', () => {
    const plaintext = 'same-api-key';
    const enc1 = encrypt(plaintext);
    const enc2 = encrypt(plaintext);
    expect(enc1).not.toBe(enc2);
    // But both decrypt correctly
    expect(decrypt(enc1)).toBe(plaintext);
    expect(decrypt(enc2)).toBe(plaintext);
  });

  it('tampering with ciphertext causes decrypt to fail', () => {
    const encrypted = encrypt('secret-key');
    const parts = encrypted.split(':');
    // Tamper with the ciphertext portion (index 2)
    parts[2] = parts[2].split('').reverse().join('');
    const tampered = parts.join(':');
    expect(() => decrypt(tampered)).toThrow();
  });

  it('empty string encrypts and decrypts correctly', () => {
    const original = '';
    const encrypted = encrypt(original);
    const decrypted = decrypt(encrypted);
    expect(decrypted).toBe(original);
  });
});
