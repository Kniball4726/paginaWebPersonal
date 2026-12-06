import { useCallback, useEffect, useRef, type PointerEvent, type RefObject } from 'react';

interface UseSignatureCanvasResult {
  readonly canvasRef: RefObject<HTMLCanvasElement | null>;
  readonly clear: () => void;
  readonly handlePointerDown: (event: PointerEvent<HTMLCanvasElement>) => void;
  readonly handlePointerMove: (event: PointerEvent<HTMLCanvasElement>) => void;
  readonly handlePointerEnd: () => void;
}

function getCanvasPoint(canvas: HTMLCanvasElement, event: PointerEvent<HTMLCanvasElement>) {
  const rect = canvas.getBoundingClientRect();
  const scaleX = rect.width > 0 ? canvas.width / rect.width : 1;
  const scaleY = rect.height > 0 ? canvas.height / rect.height : 1;
  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY,
  };
}

function getSafeContext(canvas: HTMLCanvasElement | null): CanvasRenderingContext2D | null {
  if (!canvas || typeof canvas.getContext !== 'function') {
    return null;
  }
  try {
    return canvas.getContext('2d');
  } catch {
    return null;
  }
}

export function useSignatureCanvas(
  resetVersion: number,
  hasDrawnSignature: boolean,
  onSignedChange: (signed: boolean) => void,
): UseSignatureCanvasResult {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);

  const clearCanvasSurface = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = getSafeContext(canvas);
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    isDrawingRef.current = false;
  }, []);

  const clear = useCallback(() => {
    clearCanvasSurface();
    if (hasDrawnSignature) {
      onSignedChange(false);
    }
  }, [clearCanvasSurface, hasDrawnSignature, onSignedChange]);

  useEffect(() => {
    if (resetVersion === 0) {
      return;
    }
    clearCanvasSurface();
  }, [clearCanvasSurface, resetVersion]);

  const handlePointerDown = useCallback((event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const ctx = getSafeContext(canvas);
    if (!canvas || !ctx) {
      return;
    }

    canvas.setPointerCapture?.(event.pointerId);
    const point = getCanvasPoint(canvas, event);
    ctx.strokeStyle = '#0b1320';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(point.x, point.y);
    isDrawingRef.current = true;
  }, []);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLCanvasElement>) => {
      if (!isDrawingRef.current) {
        return;
      }
      const canvas = canvasRef.current;
      const ctx = getSafeContext(canvas);
      if (!canvas || !ctx) {
        return;
      }

      const point = getCanvasPoint(canvas, event);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();

      if (!hasDrawnSignature) {
        onSignedChange(true);
      }
    },
    [hasDrawnSignature, onSignedChange],
  );

  const handlePointerEnd = useCallback(() => {
    isDrawingRef.current = false;
  }, []);

  return {
    canvasRef,
    clear,
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd,
  };
}
