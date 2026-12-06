export type AppView = 'home' | 'discovery';

export const DISCOVERY_QUERY_KEY = 'vista';
export const DISCOVERY_QUERY_VALUE = 'levantamiento';
export const DISCOVERY_VIEW_HREF = `?${DISCOVERY_QUERY_KEY}=${DISCOVERY_QUERY_VALUE}`;

export function resolveAppView(search: string, hash: string): AppView {
  try {
    const params = new URLSearchParams(search);
    if (params.get(DISCOVERY_QUERY_KEY)?.toLowerCase() === DISCOVERY_QUERY_VALUE) {
      return 'discovery';
    }
  } catch {
    // Fallback al hash si el query string es inválido
  }

  const normalizedHash = hash.replace(/^#/, '').trim().toLowerCase();
  if (normalizedHash === DISCOVERY_QUERY_VALUE) {
    return 'discovery';
  }

  return 'home';
}
