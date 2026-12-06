const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_PROTOCOLS = new Set(['https:', 'mailto:']);

export function isNonEmptyText(value: string): boolean {
  return value.trim().length > 0;
}

export function isValidEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function isSafeHref(href: string): boolean {
  const normalized = href.trim();
  if (normalized.length === 0) {
    return false;
  }

  if (normalized.startsWith('#') || (normalized.startsWith('/') && !normalized.startsWith('//'))) {
    return true;
  }

  try {
    const parsed = new URL(normalized);
    return ALLOWED_PROTOCOLS.has(parsed.protocol);
  } catch {
    return false;
  }
}

export function buildMailtoHref(email: string, subject?: string): string {
  const cleanEmail = email.trim();
  if (!isValidEmail(cleanEmail)) {
    throw new Error(`Correo electrónico inválido: "${email}"`);
  }

  if (subject && isNonEmptyText(subject)) {
    return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject.trim())}`;
  }

  return `mailto:${cleanEmail}`;
}
