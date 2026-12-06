export function hasWebGLSupport(win: Window | undefined = typeof window !== 'undefined' ? window : undefined): boolean {
  if (!win) {
    return false;
  }

  return 'WebGL2RenderingContext' in win || 'WebGLRenderingContext' in win;
}
