import { describe, expect, it } from 'vitest';
import { serviceOfferings } from '../../src/data/services';
import {
  assertValidServiceCatalog,
  buildServiceInquiryHref,
  partitionServiceOfferings,
  validateServiceCatalog,
  type ServiceOffering,
} from '../../src/domain/services';

describe('domain/services', () => {
  it('valida el catálogo real con las 4 líneas de desarrollo', () => {
    expect(validateServiceCatalog(serviceOfferings)).toEqual({ valid: true });

    const categories = serviceOfferings.map((item) => item.category);
    expect(categories).toEqual(['web', 'desktop', 'custom', 'stack']);
  });

  it('rechaza catálogos vacíos, ids duplicados o servicios con campos incompletos', () => {
    expect(validateServiceCatalog([]).valid).toBe(false);

    const invalidCatalog: ServiceOffering[] = [
      {
        id: 'dup',
        category: 'desktop',
        title: '   ',
        summary: '',
        deliverables: [],
        inquirySubject: '',
      },
      {
        id: 'dup',
        category: 'custom',
        title: 'Software a medida',
        summary: 'Descripción válida',
        deliverables: ['Entregable'],
        inquirySubject: 'Consulta',
      },
    ];

    const result = validateServiceCatalog(invalidCatalog);
    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.some((error) => error.includes('duplicado'))).toBe(true);
      expect(result.errors.some((error) => error.includes('título'))).toBe(true);
      expect(result.errors.some((error) => error.includes('entregable'))).toBe(true);
    }

    expect(() => assertValidServiceCatalog(invalidCatalog)).toThrow(
      /Catálogo de servicios inválido/i,
    );
  });

  it('construye enlaces mailto codificados con el asunto del servicio', () => {
    const desktopService = serviceOfferings.find((item) => item.category === 'desktop');
    expect(desktopService).toBeDefined();

    if (desktopService) {
      const href = buildServiceInquiryHref('glrd4726ml@gmail.com', desktopService);
      expect(href).toBe(
        `mailto:glrd4726ml@gmail.com?subject=${encodeURIComponent(desktopService.inquirySubject)}`,
      );
    }
  });

  it('separa los 3 pilares de producto del diferencial de stack y valida stackGroups', () => {
    const { coreOfferings, stackOffering } = partitionServiceOfferings(serviceOfferings);

    expect(coreOfferings.map((item) => item.category)).toEqual(['web', 'desktop', 'custom']);
    expect(stackOffering?.category).toBe('stack');
    expect(stackOffering?.stackGroups?.length).toBeGreaterThanOrEqual(4);

    const invalidStackGroupsCatalog: ServiceOffering[] = [
      {
        id: 'bad-stack',
        category: 'stack',
        title: 'Stack',
        summary: 'Resumen',
        deliverables: ['Entregable'],
        inquirySubject: 'Consulta',
        stackGroups: [{ label: '', items: [] }],
      },
    ];

    const result = validateServiceCatalog(invalidStackGroupsCatalog);
    expect(result.valid).toBe(false);
  });
});
