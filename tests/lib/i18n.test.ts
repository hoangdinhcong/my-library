import { describe, it, expect } from 'vitest';
import { t } from '../../src/lib/i18n';

describe('i18n', () => {
  it('returns English by default', () => {
    expect(t('nav.home')).toBe('Home');
  });

  it('returns Vietnamese when locale is vi', () => {
    expect(t('nav.home', 'vi')).toBe('Trang chủ');
  });

  it('falls back to English for unknown locale', () => {
    expect(t('nav.home', 'fr' as any)).toBe('Home');
  });

  it('returns key for unknown key', () => {
    expect(t('unknown.key' as any)).toBe('unknown.key');
  });
});
