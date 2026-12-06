import { useCallback, useEffect, useRef, useState } from 'react';
import { copyTextToClipboard, type ClipboardWriter } from '../services/clipboard';

export type CopyEmailStatus = 'idle' | 'copied' | 'error';

export interface UseCopyEmailResult {
  readonly status: CopyEmailStatus;
  readonly feedbackMessage: string;
  readonly copyEmail: () => Promise<void>;
}

const DEFAULT_RESET_MS = 3000;

export function useCopyEmail(
  email: string,
  resetMs: number = DEFAULT_RESET_MS,
  clipboard?: ClipboardWriter,
): UseCopyEmailResult {
  const [status, setStatus] = useState<CopyEmailStatus>('idle');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimer, [clearPendingTimer]);

  const copyEmail = useCallback(async () => {
    clearPendingTimer();
    const result = await copyTextToClipboard(email, clipboard);
    setStatus(result.ok ? 'copied' : 'error');

    timerRef.current = setTimeout(() => {
      setStatus('idle');
      timerRef.current = null;
    }, resetMs);
  }, [clearPendingTimer, clipboard, email, resetMs]);

  const feedbackMessage =
    status === 'copied'
      ? `Correo copiado: ${email}`
      : status === 'error'
        ? `No se pudo copiar automáticamente. Escríbeme a ${email}`
        : '';

  return { status, feedbackMessage, copyEmail };
}
