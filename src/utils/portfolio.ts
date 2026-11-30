export type ThemeMode = 'light' | 'dark';
export type WhatsAppTarget = 'web' | 'app' | 'wame';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormValidation {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export const WHATSAPP_DISPLAY = '0831-6501-4750';
export const WHATSAPP_RAW = '083165014750';

/**
 * Normalizes an Indonesian phone number (e.g. "0831-6501-4750", "+62 831...")
 * into digits-only international E.164 format without '+' for WhatsApp links.
 */
export function formatWhatsAppNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return `62${digits}`;
}

/**
 * Picks the smoothest default WhatsApp target for the user's device:
 * - Mobile phones -> 'wame' (opens native WhatsApp app)
 * - Laptop/Desktop -> 'web' (opens web.whatsapp.com directly without wa.me interstitial)
 */
export function detectDefaultWhatsAppTarget(userAgent: string): WhatsAppTarget {
  if (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent)) {
    return 'wame';
  }
  return 'web';
}

export interface BuildWhatsAppUrlOptions {
  phone?: string;
  name?: string;
  email?: string;
  message?: string;
  target?: WhatsAppTarget;
}

/**
 * Generates a direct WhatsApp message string.
 */
export function buildWhatsAppMessage(options: Pick<BuildWhatsAppUrlOptions, 'name' | 'email' | 'message'> = {}): string {
  const trimmedName = options.name?.trim() ?? '';
  const trimmedEmail = options.email?.trim() ?? '';
  const trimmedMessage = options.message?.trim() ?? '';

  if (!trimmedName && !trimmedMessage) {
    return 'Halo Fadhila Lestari, saya melihat website portofolio Anda.';
  }

  const senderInfo = trimmedEmail
    ? `${trimmedName} (${trimmedEmail})`
    : trimmedName || 'Pengunjung Portofolio';

  return [
    'Halo Fadhila Lestari,',
    '',
    `Saya ${senderInfo}.`,
    trimmedMessage ? `\n${trimmedMessage}` : '',
  ]
    .filter((line, index, arr) => !(line === '' && arr[index - 1] === ''))
    .join('\n');
}

/**
 * Generates a direct WhatsApp link for WhatsApp Web, Desktop/Mobile App (whatsapp://), or wa.me.
 */
export function buildWhatsAppUrl(options: BuildWhatsAppUrlOptions = {}): string {
  const normalizedPhone = formatWhatsAppNumber(options.phone ?? WHATSAPP_RAW);
  const encodedText = encodeURIComponent(buildWhatsAppMessage(options));
  const target = options.target ?? 'wame';

  if (target === 'web') {
    return `https://web.whatsapp.com/send?phone=${normalizedPhone}&text=${encodedText}`;
  }
  if (target === 'app') {
    return `whatsapp://send?phone=${normalizedPhone}&text=${encodedText}`;
  }
  return `https://wa.me/${normalizedPhone}?text=${encodedText}`;
}

/**
 * Validates the contact form fields before opening WhatsApp.
 */
export function validateContactForm(input: ContactFormInput): ContactFormValidation {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Nama lengkap wajib diisi (minimal 2 karakter).';
  }

  if (email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Format alamat email tidak valid.';
  }

  if (message.length < 5) {
    errors.message = 'Isi pesan wajib diisi (minimal 5 karakter).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Resolves the initial theme from saved storage value and system preference.
 */
export function resolveInitialTheme(savedTheme: string | null, prefersDark: boolean): ThemeMode {
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function toggleThemeValue(current: ThemeMode): ThemeMode {
  return current === 'dark' ? 'light' : 'dark';
}
