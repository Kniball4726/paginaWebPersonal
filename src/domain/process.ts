import { isNonEmptyText } from './links';

export interface ProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
}

export function assertValidProcessSteps(steps: readonly ProcessStep[]): readonly ProcessStep[] {
  if (steps.length === 0) {
    throw new Error('El proceso de trabajo debe contener al menos un paso.');
  }

  for (const step of steps) {
    if (
      !isNonEmptyText(step.number) ||
      !isNonEmptyText(step.title) ||
      !isNonEmptyText(step.description)
    ) {
      throw new Error('Cada paso del proceso debe tener número, título y descripción.');
    }
  }

  return steps;
}
