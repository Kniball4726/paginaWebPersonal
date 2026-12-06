import { useCallback } from 'react';
import type { SignatureBlockData } from '../../domain/discoveryBrief';
import { useSignatureCanvas } from '../../hooks/useSignatureCanvas';
import styles from './SignaturePad.module.css';

interface SignaturePadProps {
  readonly idPrefix: string;
  readonly title: string;
  readonly data: SignatureBlockData;
  readonly namePlaceholder: string;
  readonly rolePlaceholder: string;
  readonly resetVersion: number;
  readonly onChange: (patch: Partial<SignatureBlockData>) => void;
}

const CANVAS_WIDTH = 520;
const CANVAS_HEIGHT = 170;

export function SignaturePad({
  idPrefix,
  title,
  data,
  namePlaceholder,
  rolePlaceholder,
  resetVersion,
  onChange,
}: SignaturePadProps) {
  const handleSignedChange = useCallback(
    (signed: boolean) => onChange({ hasDrawnSignature: signed }),
    [onChange],
  );
  const { canvasRef, clear, handlePointerDown, handlePointerMove, handlePointerEnd } =
    useSignatureCanvas(resetVersion, data.hasDrawnSignature, handleSignedChange);

  return (
    <div className={styles.box}>
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <button
          type="button"
          className={styles.clearButton}
          onClick={clear}
          aria-label={`Limpiar firma de ${title}`}
        >
          Limpiar firma
        </button>
      </div>

      <div className={styles.padWrap}>
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className={styles.canvas}
          aria-label={`Área de firma manuscrita para ${title}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
        />
        <span className={styles.baseline} aria-hidden="true" />
        <span className={styles.padHint}>
          {data.hasDrawnSignature ? 'Firma registrada' : 'Firmar aquí (pantalla o papel impreso)'}
        </span>
      </div>

      <div className={styles.metaFields}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${idPrefix}-name`}>
            Aclaración
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            className={styles.input}
            placeholder={namePlaceholder}
            value={data.signerName}
            onChange={(event) => onChange({ signerName: event.target.value })}
          />
        </div>

        <div className={styles.rowTwo}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor={`${idPrefix}-role`}>
              DNI / Cargo
            </label>
            <input
              id={`${idPrefix}-role`}
              type="text"
              className={styles.input}
              placeholder={rolePlaceholder}
              value={data.signerRoleOrId}
              onChange={(event) => onChange({ signerRoleOrId: event.target.value })}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor={`${idPrefix}-date`}>
              Fecha
            </label>
            <input
              id={`${idPrefix}-date`}
              type="date"
              className={styles.input}
              value={data.signedDate}
              onChange={(event) => onChange({ signedDate: event.target.value })}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
