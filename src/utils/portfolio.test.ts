import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  detectDefaultWhatsAppTarget,
  formatWhatsAppNumber,
  resolveInitialTheme,
  toggleThemeValue,
  validateContactForm,
} from './portfolio';

test('formatWhatsAppNumber converts local Indonesian format to 62xxx', () => {
  assert.equal(formatWhatsAppNumber('0831-6501-4750'), '6283165014750');
  assert.equal(formatWhatsAppNumber('+62 831 6501 4750'), '6283165014750');
  assert.equal(formatWhatsAppNumber('6283165014750'), '6283165014750');
});

test('detectDefaultWhatsAppTarget picks web on desktop and wame on mobile', () => {
  assert.equal(
    detectDefaultWhatsAppTarget('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0'),
    'web'
  );
  assert.equal(
    detectDefaultWhatsAppTarget('Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)'),
    'wame'
  );
});

test('buildWhatsAppUrl generates web, app, and wa.me URLs correctly', () => {
  const webUrl = buildWhatsAppUrl({ target: 'web' });
  assert.ok(webUrl.startsWith('https://web.whatsapp.com/send?phone=6283165014750&text='));

  const appUrl = buildWhatsAppUrl({ target: 'app' });
  assert.ok(appUrl.startsWith('whatsapp://send?phone=6283165014750&text='));

  const wameUrl = buildWhatsAppUrl({
    target: 'wame',
    name: 'Rian Pratama',
    email: 'rian@example.com',
    message: 'Halo, ingin berdiskusi soal proyek SIMRS.',
  });
  const decoded = decodeURIComponent(wameUrl);
  assert.ok(wameUrl.startsWith('https://wa.me/6283165014750?text='));
  assert.ok(decoded.includes('Rian Pratama'));
  assert.ok(decoded.includes('rian@example.com'));
  assert.ok(decoded.includes('Halo, ingin berdiskusi soal proyek SIMRS.'));

  const msg = buildWhatsAppMessage({ name: 'Budi', message: 'Halo' });
  assert.ok(msg.includes('Saya Budi.'));
});

test('validateContactForm rejects empty fields and accepts valid input', () => {
  const invalidEmpty = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(invalidEmpty.valid, false);
  assert.ok(invalidEmpty.errors.name);
  assert.ok(invalidEmpty.errors.message);

  const invalidEmail = validateContactForm({
    name: 'Rian',
    email: 'bukan-email',
    message: 'Halo Fadhila',
  });
  assert.equal(invalidEmail.valid, false);
  assert.ok(invalidEmail.errors.email);

  const validNoEmail = validateContactForm({
    name: 'Rian Pratama',
    email: '',
    message: 'Ingin bertanya tentang pengalaman PKL.',
  });
  assert.equal(validNoEmail.valid, true);
});

test('theme helpers resolve and toggle deterministically', () => {
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
  assert.equal(toggleThemeValue('light'), 'dark');
  assert.equal(toggleThemeValue('dark'), 'light');
});
