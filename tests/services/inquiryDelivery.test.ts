import { describe, expect, it, vi } from 'vitest';
import type { ProjectInquiryValues } from '../../src/domain/inquiryForm';
import { deliverProjectInquiry } from '../../src/services/inquiryDelivery';

const SAMPLE_INQUIRY: ProjectInquiryValues = {
  clientName: 'Carlos Méndez',
  clientEmail: 'carlos@acme.com',
  company: 'Acme',
  developmentType: 'desktop',
  projectStage: 'existing',
  timeline: 'urgent',
  preferredStack: 'C# / .NET',
  projectDetails: 'Queremos modernizar una aplicación de escritorio de facturación interna.',
};

describe('services/inquiryDelivery', () => {
  it('devuelve prepared_local cuando no hay endpoint configurado', async () => {
    const result = await deliverProjectInquiry(SAMPLE_INQUIRY, { endpoint: null });
    expect(result).toEqual({ status: 'prepared_local' });
  });

  it('envía JSON por POST con _subject y devuelve sent_remote cuando el endpoint responde 200', async () => {
    const fetchFn = vi.fn().mockResolvedValue({ ok: true }) as unknown as typeof fetch;

    const result = await deliverProjectInquiry(SAMPLE_INQUIRY, {
      endpoint: 'https://api.example.com/inquiries',
      fetchFn,
    });

    expect(fetchFn).toHaveBeenCalledWith(
      'https://api.example.com/inquiries',
      expect.objectContaining({
        method: 'POST',
        body: expect.stringContaining('"_subject":"Nueva consulta (Aplicaciones de escritorio) — Carlos Méndez"'),
      }),
    );
    expect(result).toEqual({ status: 'sent_remote' });
  });

  it('devuelve status error sin lanzar excepción cuando falla la red o responde HTTP no-OK', async () => {
    const badResponseFetch = vi.fn().mockResolvedValue({ ok: false }) as unknown as typeof fetch;
    const httpError = await deliverProjectInquiry(SAMPLE_INQUIRY, {
      endpoint: 'https://api.example.com/inquiries',
      fetchFn: badResponseFetch,
    });
    expect(httpError.status).toBe('error');

    const networkErrorFetch = vi
      .fn()
      .mockRejectedValue(new Error('Network down')) as unknown as typeof fetch;
    const netError = await deliverProjectInquiry(SAMPLE_INQUIRY, {
      endpoint: 'https://api.example.com/inquiries',
      fetchFn: networkErrorFetch,
    });
    expect(netError.status).toBe('error');
  });
});
