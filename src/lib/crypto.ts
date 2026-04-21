import { randomBytes, createCipheriv, createDecipheriv } from 'node:crypto';

const ALGORITHM = 'aes-256-gcm';

function getEncryptionKey(): Buffer {
  const key = import.meta.env.ENCRYPTION_KEY;
  if (!key) throw new Error('ENCRYPTION_KEY not set');
  // Key should be 32 bytes hex-encoded (64 hex chars)
  return Buffer.from(key, 'hex');
}

export function encrypt(plaintext: string): string {
  const key = getEncryptionKey();
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, key, iv);
  let encrypted = cipher.update(plaintext, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  // Versioned format for future key rotation: v1:iv:authTag:ciphertext
  return `v1:${iv.toString('hex')}:${authTag}:${encrypted}`;
}

export function decrypt(encryptedStr: string): string {
  const key = getEncryptionKey();
  const parts = encryptedStr.split(':');

  let ivHex: string, authTagHex: string, ciphertext: string;

  if (parts[0] === 'v1') {
    // New versioned format: v1:iv:authTag:ciphertext
    [, ivHex, authTagHex, ciphertext] = parts;
  } else {
    // Legacy unversioned format: iv:authTag:ciphertext
    [ivHex, authTagHex, ciphertext] = parts;
  }

  const decipher = createDecipheriv(ALGORITHM, key, Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
  let decrypted = decipher.update(ciphertext, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}
