import { useCallback, useEffect, useState } from 'react';
import {
  DISCOVERY_VIEW_HREF,
  resolveAppView,
  type AppView,
} from '../domain/viewRoute';

function readCurrentView(): AppView {
  if (typeof window === 'undefined') {
    return 'home';
  }
  return resolveAppView(window.location.search, window.location.hash);
}

export function useAppView(): {
  readonly view: AppView;
  readonly navigateToView: (nextView: AppView) => void;
} {
  const [view, setView] = useState<AppView>(readCurrentView);

  useEffect(() => {
    const syncView = () => {
      setView(readCurrentView());
    };

    window.addEventListener('popstate', syncView);
    window.addEventListener('hashchange', syncView);
    return () => {
      window.removeEventListener('popstate', syncView);
      window.removeEventListener('hashchange', syncView);
    };
  }, []);

  const navigateToView = useCallback((nextView: AppView) => {
    if (typeof window !== 'undefined') {
      const targetUrl = nextView === 'discovery' ? DISCOVERY_VIEW_HREF : window.location.pathname;
      window.history.pushState(null, '', targetUrl);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setView(nextView);
  }, []);

  return { view, navigateToView };
}
