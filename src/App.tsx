import { lazy, Suspense } from 'react';
import { useAppView } from './hooks/useAppView';
import { HomePage } from './pages/HomePage';

const DiscoverySheetPage = lazy(() => import('./pages/DiscoverySheetPage'));

export function App() {
  const { view, navigateToView } = useAppView();

  if (view === 'discovery') {
    return (
      <Suspense fallback={null}>
        <DiscoverySheetPage onBackHome={() => navigateToView('home')} />
      </Suspense>
    );
  }

  return <HomePage onOpenDiscovery={() => navigateToView('discovery')} />;
}
