import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../../domain/theme';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { FuturisticSceneController } from '../../services/three/futuristicScene';
import { hasWebGLSupport } from '../../services/three/webglSupport';
import styles from './FuturisticBackdrop.module.css';

interface FuturisticBackdropProps {
  readonly theme: ThemeMode;
  readonly activeSection?: string | null;
}

export function FuturisticBackdrop({
  theme,
  activeSection = null,
}: FuturisticBackdropProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<FuturisticSceneController | null>(null);
  const reducedMotion = useReducedMotion();
  const themeRef = useRef<ThemeMode>(theme);
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  const activeSectionRef = useRef<string | null>(activeSection);

  themeRef.current = theme;
  reducedMotionRef.current = reducedMotion;
  activeSectionRef.current = activeSection;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !hasWebGLSupport()) {
      return undefined;
    }

    let cancelled = false;

    void import('../../services/three/futuristicScene')
      .then(({ mountFuturisticScene }) => {
        if (cancelled || !containerRef.current) {
          return;
        }
        controllerRef.current = mountFuturisticScene(containerRef.current, {
          theme: themeRef.current,
          reducedMotion: reducedMotionRef.current,
          activeSection: activeSectionRef.current,
        });
      })
      .catch(() => {
        // Degradación silenciosa al fondo CSS si falla la carga de WebGL/Three.js
      });

    return () => {
      cancelled = true;
      controllerRef.current?.dispose();
      controllerRef.current = null;
    };
  }, []);

  useEffect(() => {
    controllerRef.current?.setTheme(theme);
  }, [theme]);

  useEffect(() => {
    controllerRef.current?.setReducedMotion(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    controllerRef.current?.setActiveSection(activeSection);
  }, [activeSection]);

  return (
    <div
      ref={containerRef}
      className={styles.backdrop}
      aria-hidden="true"
      data-testid="futuristic-backdrop"
    />
  );
}
