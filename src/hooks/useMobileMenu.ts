import { useCallback, useEffect, useState } from 'react';

export interface UseMobileMenuResult {
  readonly isOpen: boolean;
  readonly toggle: () => void;
  readonly close: () => void;
}

const DEFAULT_DESKTOP_BREAKPOINT_PX = 720;

export function useMobileMenu(
  desktopBreakpointPx: number = DEFAULT_DESKTOP_BREAKPOINT_PX,
): UseMobileMenuResult {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > desktopBreakpointPx) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [desktopBreakpointPx, isOpen]);

  return { isOpen, toggle, close };
}
