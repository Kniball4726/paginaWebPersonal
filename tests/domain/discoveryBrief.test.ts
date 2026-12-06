import { describe, expect, it } from 'vitest';
import {
  createInitialDiscoveryBrief,
  formatDiscoveryBriefMarkdown,
  formatRequirementCode,
} from '../../src/domain/discoveryBrief';
import { DISCOVERY_VIEW_HREF, resolveAppView } from '../../src/domain/viewRoute';

describe('domain/discoveryBrief y domain/viewRoute', () => {
  it('resuelve la vista de levantamiento desde query string o hash y vuelve a home por defecto', () => {
    expect(resolveAppView('', '')).toBe('home');
    expect(resolveAppView('?vista=otro', '')).toBe('home');
    expect(resolveAppView(DISCOVERY_VIEW_HREF, '')).toBe('discovery');
    expect(resolveAppView('', '#levantamiento')).toBe('discovery');
  });

  it('crea un acta inicial válida y exporta el documento completo en Markdown con RF, RNF y firmas', () => {
    const initial = createInitialDiscoveryBrief('2026-12-06');

    expect(initial.actaCode).toBe('ACTA-2026-001');
    expect(initial.functionalRequirements).toHaveLength(3);
    expect(formatRequirementCode(0)).toBe('RF-01');
    expect(formatRequirementCode(9)).toBe('RF-10');

    const markdown = formatDiscoveryBriefMarkdown({
      ...initial,
      clientName: 'Lucía Fernández',
      clientRole: 'Gerente de Operaciones',
      companyName: 'Logística Sur',
      projectName: 'Control de Depósito',
      functionalRequirements: [
        { id: 'rf-1', description: 'Registrar ingresos con escaneo QR', priority: 'alta' },
      ],
      prototypeScope: 'Pantallas de ingreso, stock en vivo y reporte diario.',
      clientSignature: {
        signerName: 'Lucía Fernández',
        signerRoleOrId: 'Gerente de Operaciones',
        signedDate: '2026-12-06',
        hasDrawnSignature: true,
      },
    });

    expect(markdown).toContain('# Acta de Levantamiento de Requerimientos — ACTA-2026-001');
    expect(markdown).toContain('Lucía Fernández');
    expect(markdown).toContain('Logística Sur');
    expect(markdown).toContain('| RF-01 | Registrar ingresos con escaneo QR | Alta (MVP) |');
    expect(markdown).toContain('Usuarios, login y roles (RBAC)');
    expect(markdown).toContain('Firmado en pantalla');
  });
});
