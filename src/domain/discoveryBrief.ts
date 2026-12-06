import {
  getNonFunctionalLabel,
  getPriorityLabel,
  getSolutionKindLabel,
  type MeetingModality,
  type NonFunctionalFlag,
  type RequirementPriority,
  type SolutionKind,
} from './discoveryOptions';

export interface FunctionalRequirementItem {
  readonly id: string;
  readonly description: string;
  readonly priority: RequirementPriority;
}

export interface SignatureBlockData {
  readonly signerName: string;
  readonly signerRoleOrId: string;
  readonly signedDate: string;
  readonly hasDrawnSignature: boolean;
}

export interface DiscoveryBrief {
  readonly actaCode: string;
  readonly meetingDate: string;
  readonly meetingLocation: string;
  readonly modality: MeetingModality;
  readonly clientName: string;
  readonly clientRole: string;
  readonly companyName: string;
  readonly clientEmail: string;
  readonly clientPhone: string;
  readonly secondaryContact: string;
  readonly projectName: string;
  readonly solutionKinds: readonly SolutionKind[];
  readonly currentProblem: string;
  readonly mainObjective: string;
  readonly targetUsers: string;
  readonly outOfScope: string;
  readonly functionalRequirements: readonly FunctionalRequirementItem[];
  readonly nonFunctionalFlags: readonly NonFunctionalFlag[];
  readonly platformNotes: string;
  readonly performanceNotes: string;
  readonly securityAndStackNotes: string;
  readonly prototypeScope: string;
  readonly targetTimeline: string;
  readonly clientDeliverables: string;
  readonly clientSignature: SignatureBlockData;
  readonly developerSignature: SignatureBlockData;
}

export function formatRequirementCode(index: number): string {
  return `RF-${String(index + 1).padStart(2, '0')}`;
}

export function createInitialDiscoveryBrief(todayIso: string): DiscoveryBrief {
  const year = todayIso.slice(0, 4) || '2026';

  return {
    actaCode: `ACTA-${year}-001`,
    meetingDate: todayIso,
    meetingLocation: '',
    modality: 'presencial',
    clientName: '',
    clientRole: '',
    companyName: '',
    clientEmail: '',
    clientPhone: '',
    secondaryContact: '',
    projectName: '',
    solutionKinds: ['custom'],
    currentProblem: '',
    mainObjective: '',
    targetUsers: '',
    outOfScope: '',
    functionalRequirements: [
      { id: 'rf-1', description: '', priority: 'alta' },
      { id: 'rf-2', description: '', priority: 'alta' },
      { id: 'rf-3', description: '', priority: 'media' },
    ],
    nonFunctionalFlags: ['auth-rbac', 'backups'],
    platformNotes: '',
    performanceNotes: '',
    securityAndStackNotes: '',
    prototypeScope: '',
    targetTimeline: '',
    clientDeliverables: '',
    clientSignature: {
      signerName: '',
      signerRoleOrId: '',
      signedDate: todayIso,
      hasDrawnSignature: false,
    },
    developerSignature: {
      signerName: 'Gregory Rodriguez',
      signerRoleOrId: 'Desarrollador de Software',
      signedDate: todayIso,
      hasDrawnSignature: false,
    },
  };
}

function fieldOrDash(value: string): string {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : '_Pendiente de completar_';
}

export function formatDiscoveryBriefMarkdown(brief: DiscoveryBrief): string {
  const solutions =
    brief.solutionKinds.length > 0
      ? brief.solutionKinds.map(getSolutionKindLabel).join(', ')
      : 'Sin definir';
  const rnfItems =
    brief.nonFunctionalFlags.length > 0
      ? brief.nonFunctionalFlags.map((flag) => `- [x] ${getNonFunctionalLabel(flag)}`).join('\n')
      : '- _Sin criterios marcados_';

  const rfLines = brief.functionalRequirements
    .map((item, idx) => {
      const code = formatRequirementCode(idx);
      const desc = item.description.trim() || '_Por definir_';
      return `| ${code} | ${desc.replace(/\|/g, '\\|')} | ${getPriorityLabel(item.priority)} |`;
    })
    .join('\n');

  const clientSignStatus = brief.clientSignature.hasDrawnSignature
    ? 'Firmado en pantalla'
    : 'Firma manuscrita / pendiente';
  const devSignStatus = brief.developerSignature.hasDrawnSignature
    ? 'Firmado en pantalla'
    : 'Firma manuscrita / pendiente';

  return [
    `# Acta de Levantamiento de Requerimientos — ${brief.actaCode || 'ACTA'}`,
    '',
    `- **Fecha:** ${fieldOrDash(brief.meetingDate)}`,
    `- **Lugar / Modalidad:** ${fieldOrDash(brief.meetingLocation)} (${brief.modality})`,
    `- **Proyecto:** ${fieldOrDash(brief.projectName)}`,
    `- **Tipo de solución:** ${solutions}`,
    '',
    '## 1. Datos del cliente',
    `- **Nombre:** ${fieldOrDash(brief.clientName)} (${fieldOrDash(brief.clientRole)})`,
    `- **Empresa / Organización:** ${fieldOrDash(brief.companyName)}`,
    `- **Correo:** ${fieldOrDash(brief.clientEmail)}`,
    `- **Teléfono / WhatsApp:** ${fieldOrDash(brief.clientPhone)}`,
    ...(brief.secondaryContact.trim()
      ? [`- **Referente secundario:** ${brief.secondaryContact.trim()}`]
      : []),
    '',
    '## 2. Contexto y alcance inicial',
    `- **Problema actual:** ${fieldOrDash(brief.currentProblem)}`,
    `- **Objetivo principal:** ${fieldOrDash(brief.mainObjective)}`,
    `- **Usuarios y roles previstos:** ${fieldOrDash(brief.targetUsers)}`,
    `- **Fuera de alcance inicial:** ${fieldOrDash(brief.outOfScope)}`,
    '',
    '## 3. Requerimientos Funcionales (RF)',
    '| Código | Requerimiento | Prioridad |',
    '| --- | --- | --- |',
    rfLines,
    '',
    '## 4. Requerimientos No Funcionales (RNF)',
    rnfItems,
    `- **Plataformas / despliegue:** ${fieldOrDash(brief.platformNotes)}`,
    `- **Rendimiento y volumen:** ${fieldOrDash(brief.performanceNotes)}`,
    `- **Seguridad, integraciones y stack:** ${fieldOrDash(brief.securityAndStackNotes)}`,
    '',
    '## 5. Prototipo inicial, plazos e insumos',
    `- **Alcance del prototipo acordado:** ${fieldOrDash(brief.prototypeScope)}`,
    `- **Horizonte / fecha objetivo:** ${fieldOrDash(brief.targetTimeline)}`,
    `- **Insumos a entregar por el cliente:** ${fieldOrDash(brief.clientDeliverables)}`,
    '',
    '## 6. Conformidad inicial del prototipo y firmas',
    `- **Cliente:** ${fieldOrDash(brief.clientSignature.signerName || brief.clientName)} — ${fieldOrDash(brief.clientSignature.signerRoleOrId || brief.clientRole)} (${fieldOrDash(brief.clientSignature.signedDate)}) · ${clientSignStatus}`,
    `- **Responsable técnico:** ${fieldOrDash(brief.developerSignature.signerName)} — ${fieldOrDash(brief.developerSignature.signerRoleOrId)} (${fieldOrDash(brief.developerSignature.signedDate)}) · ${devSignStatus}`,
  ].join('\n');
}
