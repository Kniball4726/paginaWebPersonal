export interface PngDimensions {
  readonly width: number;
  readonly height: number;
}

export interface SiteMetadataSpec {
  readonly siteUrl: string;
  readonly title: string;
  readonly description: string;
  readonly siteName: string;
  readonly locale: string;
  readonly faviconPath: string;
  readonly ogImagePath: string;
  readonly ogImageWidth: number;
  readonly ogImageHeight: number;
  readonly ogImageAlt: string;
  readonly themeColorDark: string;
  readonly themeColorLight: string;
}

export type SiteMetadataValidationResult =
  | { readonly valid: true }
  | { readonly valid: false; readonly errors: readonly string[] };

export const SITE_METADATA: SiteMetadataSpec = {
  siteUrl: 'https://paginawebpersonal.onrender.com',
  title: 'Gregory Rodriguez — Desarrollo de Software, Web y Escritorio',
  description:
    'Gregory Rodriguez — Desarrollo de aplicaciones web, aplicaciones de escritorio y software a medida en el stack que prefieras, desde Argentina.',
  siteName: 'Gregory Rodriguez',
  locale: 'es_AR',
  faviconPath: '/favicon.svg',
  ogImagePath: '/og-card.png',
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: 'Gregory Rodriguez — Software a medida, aplicaciones web y de escritorio desde Argentina',
  themeColorDark: '#090d14',
  themeColorLight: '#f3f6fa',
};

function normalizeSiteOrigin(siteUrl: string): string {
  return siteUrl.replace(/\/+$/, '');
}

export function resolveCanonicalUrl(spec: SiteMetadataSpec = SITE_METADATA): string {
  return `${normalizeSiteOrigin(spec.siteUrl)}/`;
}

export function resolveOgImageUrl(spec: SiteMetadataSpec = SITE_METADATA): string {
  const origin = normalizeSiteOrigin(spec.siteUrl);
  const path = spec.ogImagePath.startsWith('/') ? spec.ogImagePath : `/${spec.ogImagePath}`;
  return `${origin}${path}`;
}

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a] as const;

export function parsePngDimensions(bytes: Uint8Array): PngDimensions | null {
  if (bytes.length < 24) {
    return null;
  }

  for (let i = 0; i < PNG_SIGNATURE.length; i += 1) {
    if (bytes[i] !== PNG_SIGNATURE[i]) {
      return null;
    }
  }

  // IHDR chunk starts at byte 12 ("IHDR"), width at 16..19, height at 20..23 (big-endian)
  const isIhdr =
    bytes[12] === 0x49 &&
    bytes[13] === 0x48 &&
    bytes[14] === 0x44 &&
    bytes[15] === 0x52;
  if (!isIhdr) {
    return null;
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint32(16, false);
  const height = view.getUint32(20, false);

  if (width === 0 || height === 0) {
    return null;
  }

  return { width, height };
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildRequiredHeadPatterns(
  spec: SiteMetadataSpec,
): ReadonlyArray<readonly [string, RegExp]> {
  const favicon = escapeRegExp(spec.faviconPath);
  const canonical = escapeRegExp(resolveCanonicalUrl(spec));
  const ogImage = escapeRegExp(resolveOgImageUrl(spec));
  const darkColor = escapeRegExp(spec.themeColorDark);
  const lightColor = escapeRegExp(spec.themeColorLight);
  const locale = escapeRegExp(spec.locale);

  return [
    ['favicon SVG', new RegExp(`<link[^>]+rel="icon"[^>]+href="${favicon}"`, 'i')],
    ['canonical', new RegExp(`<link[^>]+rel="canonical"[^>]+href="${canonical}"`, 'i')],
    ['theme-color oscuro', new RegExp(`<meta[^>]+name="theme-color"[^>]+${darkColor}`, 'i')],
    ['theme-color claro', new RegExp(`<meta[^>]+name="theme-color"[^>]+${lightColor}`, 'i')],
    ['og:type', /<meta[^>]+property="og:type"[^>]+content="website"/i],
    ['og:url', new RegExp(`<meta[^>]+property="og:url"[^>]+content="${canonical}"`, 'i')],
    ['og:locale', new RegExp(`<meta[^>]+property="og:locale"[^>]+content="${locale}"`, 'i')],
    ['og:title', /<meta[^>]+property="og:title"[^>]+content="[^"]+"/i],
    ['og:description', /<meta[^>]+property="og:description"[^>]+content="[^"]+"/i],
    ['og:image', new RegExp(`<meta[^>]+property="og:image"[^>]+content="${ogImage}"`, 'i')],
    [
      'og:image:width',
      new RegExp(`<meta[^>]+property="og:image:width"[^>]+content="${spec.ogImageWidth}"`, 'i'),
    ],
    [
      'og:image:height',
      new RegExp(`<meta[^>]+property="og:image:height"[^>]+content="${spec.ogImageHeight}"`, 'i'),
    ],
    ['twitter:card', /<meta[^>]+name="twitter:card"[^>]+content="summary_large_image"/i],
    ['twitter:image', new RegExp(`<meta[^>]+name="twitter:image"[^>]+content="${ogImage}"`, 'i')],
  ];
}

export function validateHtmlHeadMetadata(
  html: string,
  spec: SiteMetadataSpec = SITE_METADATA,
): SiteMetadataValidationResult {
  const errors: string[] = [];

  for (const [label, pattern] of buildRequiredHeadPatterns(spec)) {
    if (!pattern.test(html)) {
      errors.push(`Falta o es inválida la etiqueta de metadatos "${label}" en index.html.`);
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true };
}
