import { describe, expect, it } from 'vitest';
import { freelancerProfile } from '../../src/data/profile';
import {
  assertValidFreelancerProfile,
  buildMailtoHref,
  getAvailabilityMeta,
  isSafeHref,
  isValidEmail,
  validateFreelancerProfile,
  type FreelancerProfile,
} from '../../src/domain/profile';

describe('domain/profile', () => {
  it('valida correctamente el perfil real de Gregory Rodriguez', () => {
    expect(validateFreelancerProfile(freelancerProfile)).toEqual({ valid: true });
    expect(freelancerProfile.name).toBe('Gregory Rodriguez');
    expect(freelancerProfile.contactEmail).toBe('glrd4726ml@gmail.com');
  });

  it('mapea cada estado de disponibilidad a su etiqueta y tono en español', () => {
    expect(getAvailabilityMeta('available')).toEqual({
      label: 'Disponible para nuevos proyectos',
      tone: 'positive',
    });
    expect(getAvailabilityMeta('limited')).toEqual({
      label: 'Agenda limitada para este mes',
      tone: 'caution',
    });
    expect(getAvailabilityMeta('unavailable')).toEqual({
      label: 'Agenda completa temporalmente',
      tone: 'neutral',
    });
  });

  it('permite esquemas seguros y rechaza esquemas peligrosos en enlaces', () => {
    expect(isSafeHref('https://github.com/Kniball4726')).toBe(true);
    expect(isSafeHref('mailto:glrd4726ml@gmail.com')).toBe(true);
    expect(isSafeHref('#canales')).toBe(true);
    expect(isSafeHref('/proyectos')).toBe(true);

    expect(isSafeHref('javascript:alert(1)')).toBe(false);
    expect(isSafeHref('data:text/html,<script>alert(1)</script>')).toBe(false);
    expect(isSafeHref('//evil.example.com')).toBe(false);
    expect(isSafeHref('   ')).toBe(false);
  });

  it('valida correos electrónicos y construye enlaces mailto seguros', () => {
    expect(isValidEmail('glrd4726ml@gmail.com')).toBe(true);
    expect(isValidEmail('correo-invalido')).toBe(false);

    expect(buildMailtoHref('glrd4726ml@gmail.com')).toBe('mailto:glrd4726ml@gmail.com');
    expect(buildMailtoHref('glrd4726ml@gmail.com', 'Hola mundo')).toBe(
      'mailto:glrd4726ml@gmail.com?subject=Hola%20mundo',
    );
    expect(() => buildMailtoHref('invalido')).toThrow(/inválido/i);
  });

  it('reporta errores explícitos ante campos vacíos o URLs inseguras', () => {
    const invalidProfile: FreelancerProfile = {
      ...freelancerProfile,
      headline: '   ',
      contactEmail: 'no-es-correo',
      primaryCta: {
        label: 'Hack',
        href: 'javascript:alert(1)',
        external: true,
      },
      socialLinks: [
        {
          id: 'bad',
          label: 'Enlace inseguro',
          href: 'data:text/html,boom',
          external: true,
        },
      ],
    };

    const result = validateFreelancerProfile(invalidProfile);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.some((error) => error.includes('headline'))).toBe(true);
      expect(result.errors.some((error) => error.includes('contactEmail'))).toBe(true);
      expect(result.errors.some((error) => error.includes('primaryCta.href'))).toBe(true);
      expect(result.errors.some((error) => error.includes('Enlace inseguro'))).toBe(true);
    }

    expect(() => assertValidFreelancerProfile(invalidProfile)).toThrow(
      /Perfil de freelancer inválido/i,
    );
  });
});
