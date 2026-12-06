import { describe, expect, it } from 'vitest';
import {
  buildInquiryMailtoHref,
  DEFAULT_INQUIRY_VALUES,
  formatInquirySummary,
  getResponseExpectation,
  validateInquiryForm,
  type ProjectInquiryValues,
} from '../../src/domain/inquiryForm';

const VALID_WEB_INQUIRY: ProjectInquiryValues = {
  clientName: 'Lucía Fernández',
  clientEmail: 'lucia@startup.com',
  company: 'Norte Digital',
  developmentType: 'web',
  projectStage: 'new',
  timeline: 'quarter',
  preferredStack: '',
  projectDetails: 'Necesitamos una plataforma web para gestión de pedidos y panel interno.',
};

describe('domain/inquiryForm', () => {
  it('valida correctamente una solicitud completa sin requerir stack para desarrollo web', () => {
    const result = validateInquiryForm(VALID_WEB_INQUIRY);
    expect(result.valid).toBe(true);
  });

  it('reporta errores específicos cuando faltan datos obligatorios o el correo es inválido', () => {
    const result = validateInquiryForm({
      ...DEFAULT_INQUIRY_VALUES,
      clientName: 'A',
      clientEmail: 'correo-malo',
      projectDetails: 'muy corto',
    });

    expect(result.valid).toBe(false);
    if (!result.valid) {
      expect(result.errors.clientName).toBeDefined();
      expect(result.errors.clientEmail).toBeDefined();
      expect(result.errors.projectDetails).toBeDefined();
      expect(result.errors.preferredStack).toBeUndefined();
    }
  });

  it('exige indicar el stack preferido cuando el cliente elige "En el stack que prefieras"', () => {
    const missingStack = validateInquiryForm({
      ...VALID_WEB_INQUIRY,
      developmentType: 'stack',
      preferredStack: '   ',
    });

    expect(missingStack.valid).toBe(false);
    if (!missingStack.valid) {
      expect(missingStack.errors.preferredStack).toMatch(/stack/i);
    }

    const withStack = validateInquiryForm({
      ...VALID_WEB_INQUIRY,
      developmentType: 'stack',
      preferredStack: 'Python + FastAPI + PostgreSQL',
    });
    expect(withStack.valid).toBe(true);
  });

  it('adapta el mensaje de expectativa según etapa y urgencia y genera resumen + mailto seguro', () => {
    expect(
      getResponseExpectation({ ...VALID_WEB_INQUIRY, timeline: 'urgent' }),
    ).toMatch(/prioridad alta/i);
    expect(
      getResponseExpectation({ ...VALID_WEB_INQUIRY, projectStage: 'existing' }),
    ).toMatch(/base existente/i);

    const summary = formatInquirySummary(VALID_WEB_INQUIRY);
    expect(summary).toContain('Lucía Fernández');
    expect(summary).toContain('Aplicaciones web');
    expect(summary).toContain('Idea desde cero');
    expect(summary).toContain('1 a 3 meses');

    const href = buildInquiryMailtoHref('glrd4726ml@gmail.com', VALID_WEB_INQUIRY);
    expect(href.startsWith('mailto:glrd4726ml@gmail.com?subject=')).toBe(true);
    expect(href).toContain('&body=');
    expect(() => buildInquiryMailtoHref('invalido', VALID_WEB_INQUIRY)).toThrow(/inválido/i);
  });
});
