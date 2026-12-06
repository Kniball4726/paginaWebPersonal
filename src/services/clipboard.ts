export interface ClipboardWriter {
  writeText(text: string): Promise<void>;
}

export interface CopyResult {
  readonly ok: boolean;
}

export async function copyTextToClipboard(
  text: string,
  clipboard?: ClipboardWriter,
): Promise<CopyResult> {
  const targetClipboard =
    clipboard ?? (typeof navigator !== 'undefined' ? navigator.clipboard : undefined);

  if (!targetClipboard || typeof targetClipboard.writeText !== 'function') {
    return { ok: false };
  }

  try {
    await targetClipboard.writeText(text);
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
