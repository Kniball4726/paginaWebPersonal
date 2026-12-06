import { useCallback, useRef, useState } from 'react';
import {
  createInitialDiscoveryBrief,
  type DiscoveryBrief,
  type FunctionalRequirementItem,
  type SignatureBlockData,
} from '../domain/discoveryBrief';
import type { NonFunctionalFlag, RequirementPriority, SolutionKind } from '../domain/discoveryOptions';

function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export type DiscoveryTextField = Exclude<
  keyof DiscoveryBrief,
  | 'solutionKinds'
  | 'functionalRequirements'
  | 'nonFunctionalFlags'
  | 'clientSignature'
  | 'developerSignature'
>;

export interface UseDiscoveryBriefResult {
  readonly brief: DiscoveryBrief;
  readonly resetVersion: number;
  readonly setField: <K extends DiscoveryTextField>(field: K, value: DiscoveryBrief[K]) => void;
  readonly toggleSolutionKind: (kind: SolutionKind) => void;
  readonly toggleNonFunctionalFlag: (flag: NonFunctionalFlag) => void;
  readonly addRequirement: () => void;
  readonly updateRequirement: (
    id: string,
    patch: Partial<Pick<FunctionalRequirementItem, 'description' | 'priority'>>,
  ) => void;
  readonly removeRequirement: (id: string) => void;
  readonly updateSignature: (
    party: 'clientSignature' | 'developerSignature',
    patch: Partial<SignatureBlockData>,
  ) => void;
  readonly resetBrief: () => void;
}

export function useDiscoveryBrief(): UseDiscoveryBriefResult {
  const nextIdRef = useRef(4);
  const [brief, setBrief] = useState<DiscoveryBrief>(() =>
    createInitialDiscoveryBrief(getTodayIsoDate()),
  );
  const [resetVersion, setResetVersion] = useState(0);

  const setField = useCallback(
    <K extends DiscoveryTextField>(field: K, value: DiscoveryBrief[K]) => {
      setBrief((prev) => ({ ...prev, [field]: value }));
    },
    [],
  );

  const toggleSolutionKind = useCallback((kind: SolutionKind) => {
    setBrief((prev) => {
      const exists = prev.solutionKinds.includes(kind);
      const next = exists
        ? prev.solutionKinds.filter((item) => item !== kind)
        : [...prev.solutionKinds, kind];
      return { ...prev, solutionKinds: next };
    });
  }, []);

  const toggleNonFunctionalFlag = useCallback((flag: NonFunctionalFlag) => {
    setBrief((prev) => {
      const exists = prev.nonFunctionalFlags.includes(flag);
      const next = exists
        ? prev.nonFunctionalFlags.filter((item) => item !== flag)
        : [...prev.nonFunctionalFlags, flag];
      return { ...prev, nonFunctionalFlags: next };
    });
  }, []);

  const addRequirement = useCallback(() => {
    const id = `rf-${nextIdRef.current}`;
    nextIdRef.current += 1;
    setBrief((prev) => ({
      ...prev,
      functionalRequirements: [
        ...prev.functionalRequirements,
        { id, description: '', priority: 'media' as RequirementPriority },
      ],
    }));
  }, []);

  const updateRequirement = useCallback(
    (id: string, patch: Partial<Pick<FunctionalRequirementItem, 'description' | 'priority'>>) => {
      setBrief((prev) => ({
        ...prev,
        functionalRequirements: prev.functionalRequirements.map((item) =>
          item.id === id ? { ...item, ...patch } : item,
        ),
      }));
    },
    [],
  );

  const removeRequirement = useCallback((id: string) => {
    setBrief((prev) => {
      if (prev.functionalRequirements.length <= 1) {
        return prev;
      }
      return {
        ...prev,
        functionalRequirements: prev.functionalRequirements.filter((item) => item.id !== id),
      };
    });
  }, []);

  const updateSignature = useCallback(
    (party: 'clientSignature' | 'developerSignature', patch: Partial<SignatureBlockData>) => {
      setBrief((prev) => ({
        ...prev,
        [party]: { ...prev[party], ...patch },
      }));
    },
    [],
  );

  const resetBrief = useCallback(() => {
    nextIdRef.current = 4;
    setBrief(createInitialDiscoveryBrief(getTodayIsoDate()));
    setResetVersion((prev) => prev + 1);
  }, []);

  return {
    brief,
    resetVersion,
    setField,
    toggleSolutionKind,
    toggleNonFunctionalFlag,
    addRequirement,
    updateRequirement,
    removeRequirement,
    updateSignature,
    resetBrief,
  };
}
