import {
  formatInquirySummary,
  getDevelopmentTypeLabel,
  getProjectStageLabel,
  getProjectTimelineLabel,
  type ProjectInquiryValues,
} from '../domain/inquiryForm';

export type InquiryDeliveryResult =
  | { readonly status: 'sent_remote' }
  | { readonly status: 'prepared_local' }
  | { readonly status: 'error'; readonly message: string };

export interface InquiryDeliveryOptions {
  readonly endpoint?: string | null;
  readonly fetchFn?: typeof fetch;
}

export type InquiryDeliveryFn = (
  values: ProjectInquiryValues,
  options?: InquiryDeliveryOptions,
) => Promise<InquiryDeliveryResult>;

function getConfiguredEndpoint(): string | undefined {
  const envEndpoint = import.meta.env.VITE_INQUIRY_ENDPOINT;
  if (typeof envEndpoint === 'string' && envEndpoint.trim().length > 0) {
    return envEndpoint.trim();
  }
  return undefined;
}

export async function deliverProjectInquiry(
  values: ProjectInquiryValues,
  options: InquiryDeliveryOptions = {},
): Promise<InquiryDeliveryResult> {
  const endpoint =
    options.endpoint === null
      ? undefined
      : options.endpoint?.trim() || getConfiguredEndpoint();
  if (!endpoint) {
    return { status: 'prepared_local' };
  }

  const fetchImpl = options.fetchFn ?? (typeof fetch === 'function' ? fetch : undefined);
  if (!fetchImpl) {
    return {
      status: 'error',
      message: 'No se encontró soporte de red. Usa las opciones directas para enviar tu consulta.',
    };
  }

  try {
    const developmentLabel = getDevelopmentTypeLabel(values.developmentType);
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: `Nueva consulta (${developmentLabel}) — ${values.clientName}`,
        name: values.clientName,
        email: values.clientEmail,
        company: values.company,
        developmentType: developmentLabel,
        projectStage: getProjectStageLabel(values.projectStage),
        timeline: getProjectTimelineLabel(values.timeline),
        preferredStack: values.preferredStack,
        details: values.projectDetails,
        summary: formatInquirySummary(values),
      }),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message:
          'El envío directo no respondió correctamente. Puedes enviar la consulta por correo o copiar el resumen.',
      };
    }

    return { status: 'sent_remote' };
  } catch {
    return {
      status: 'error',
      message:
        'Sin conexión con el servicio de envío. Puedes abrir la consulta en tu correo o copiar el resumen.',
    };
  }
}
