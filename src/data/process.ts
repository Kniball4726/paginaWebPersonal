import { assertValidProcessSteps, type ProcessStep } from '../domain/process';

export const workProcessSteps: readonly ProcessStep[] = assertValidProcessSteps([
  {
    number: '01',
    title: 'Descubrimiento claro',
    description:
      'Revisamos el problema, los objetivos y si prefieres un stack específico o una recomendación técnica pragmática.',
  },
  {
    number: '02',
    title: 'Entregas semanales verificables',
    description:
      'Acordamos alcance y tiempos concretos, avanzando con versiones probadas que puedes revisar desde la primera semana.',
  },
  {
    number: '03',
    title: 'Producción y código transferible',
    description:
      'Entrego software modular, documentado y respaldado por pruebas automatizadas para que tu equipo pueda evolucionarlo sin fricción.',
  },
]);
