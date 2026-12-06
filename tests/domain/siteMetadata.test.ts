import { describe, expect, it } from 'vitest';
import indexHtml from '../../index.html?raw';
import faviconSvg from '../../public/favicon.svg?raw';
import {
  parsePngDimensions,
  resolveCanonicalUrl,
  resolveOgImageUrl,
  SITE_METADATA,
  validateHtmlHeadMetadata,
} from '../../src/domain/siteMetadata';

function createPngHeader(width: number, height: number): Uint8Array {
  const bytes = new Uint8Array(24);
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0);
  bytes.set([0x00, 0x00, 0x00, 0x0d], 8);
  bytes.set([0x49, 0x48, 0x44, 0x52], 12);
  const view = new DataView(bytes.buffer);
  view.setUint32(16, width, false);
  view.setUint32(20, height, false);
  return bytes;
}

describe('domain/siteMetadata', () => {
  it('valida todas las etiquetas de identidad externa y Open Graph absolutas en index.html', () => {
    expect(resolveCanonicalUrl()).toBe('https://paginawebpersonal.onrender.com/');
    expect(resolveOgImageUrl()).toBe('https://paginawebpersonal.onrender.com/og-card.png');
    expect(validateHtmlHeadMetadata(indexHtml)).toEqual({ valid: true });

    const invalid = validateHtmlHeadMetadata('<html><head><title>Incompleto</title></head></html>');
    expect(invalid.valid).toBe(false);
    if (!invalid.valid) {
      expect(invalid.errors.length).toBeGreaterThanOrEqual(5);
    }
  });

  it('verifica que public/favicon.svg es un SVG óptico válido', () => {
    expect(faviconSvg).toContain('<svg');
    expect(faviconSvg).toContain('viewBox="0 0 64 64"');
    expect(faviconSvg).toContain('#090d14');
    expect(faviconSvg).toContain('#38bdf8');
  });

  it('lee dimensiones válidas desde encabezados PNG y rechaza datos inválidos', () => {
    const validHeader = createPngHeader(SITE_METADATA.ogImageWidth, SITE_METADATA.ogImageHeight);
    expect(parsePngDimensions(validHeader)).toEqual({ width: 1200, height: 630 });

    expect(parsePngDimensions(new Uint8Array([1, 2, 3]))).toBeNull();
    expect(parsePngDimensions(createPngHeader(0, 630))).toBeNull();

    const badChunk = createPngHeader(1200, 630);
    badChunk[12] = 0x58;
    expect(parsePngDimensions(badChunk)).toBeNull();
  });
});
