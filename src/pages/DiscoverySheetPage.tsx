import { useCallback, useState } from 'react';
import { freelancerProfile } from '../data/profile';
import { formatDiscoveryBriefMarkdown } from '../domain/discoveryBrief';
import type { ThemeMode } from '../domain/theme';
import { useDiscoveryBrief } from '../hooks/useDiscoveryBrief';
import { useTheme } from '../hooks/useTheme';
import { copyTextToClipboard, type ClipboardWriter } from '../services/clipboard';
import type { ThemeStorageAdapter } from '../services/themeStorage';
import { ClientMeetingSection } from '../components/discovery/ClientMeetingSection';
import { DiscoveryToolbar } from '../components/discovery/DiscoveryToolbar';
import { PrototypeSignoffSection } from '../components/discovery/PrototypeSignoffSection';
import { RequirementsSection } from '../components/discovery/RequirementsSection';
import { ScopeVisionSection } from '../components/discovery/ScopeVisionSection';
import styles from '../components/discovery/DiscoverySheet.module.css';

interface DiscoverySheetPageProps {
  readonly onBackHome: () => void;
  readonly clipboard?: ClipboardWriter;
  readonly onPrint?: () => void;
  readonly initialTheme?: ThemeMode;
  readonly themeStorage?: ThemeStorageAdapter;
}

export function DiscoverySheetPage({
  onBackHome,
  clipboard,
  onPrint,
  initialTheme,
  themeStorage,
}: DiscoverySheetPageProps) {
  const { theme, toggleTheme } = useTheme({
    initialTheme,
    storage: themeStorage,
  });
  const {
    brief,
    resetVersion,
    setField,
    toggleSolutionKind,
    toggleNonFunctionalFlag,
    addRequirement,
    updateRequirement,
    removeRequirement,
    updateSignature,
    resetBrief,
  } = useDiscoveryBrief();
  const [copyFeedback, setCopyFeedback] = useState('');

  const handlePrint = useCallback(() => {
    if (onPrint) {
      onPrint();
      return;
    }
    window.print();
  }, [onPrint]);

  const handleCopyMarkdown = useCallback(async () => {
    const markdown = formatDiscoveryBriefMarkdown(brief);
    const result = await copyTextToClipboard(markdown, clipboard);
    setCopyFeedback(
      result.ok
        ? 'Acta copiada en formato Markdown. Lista para guardar o pegar en specs/.'
        : 'No se pudo copiar automáticamente. Usa "Imprimir / Guardar PDF" para resguardar el acta.',
    );
  }, [brief, clipboard]);

  const handleReset = useCallback(() => {
    resetBrief();
    setCopyFeedback('Acta reiniciada para una nueva reunión.');
  }, [resetBrief]);

  return (
    <div className={styles.page}>
      <DiscoveryToolbar
        theme={theme}
        copyFeedback={copyFeedback}
        onToggleTheme={toggleTheme}
        onBackHome={onBackHome}
        onPrint={handlePrint}
        onCopyMarkdown={() => void handleCopyMarkdown()}
        onReset={handleReset}
      />

      <main id="contenido-principal" className={styles.sheet}>
        <header className={styles.docHeader}>
          <div className={styles.docBrand}>
            <p className={styles.docKicker}>LEVANTAMIENTO PRESENCIAL · {brief.actaCode}</p>
            <h1 className={styles.docTitle}>
              Acta de Requerimientos Iniciales y Aceptación de Prototipo
            </h1>
            <p className={styles.docSubtitle}>
              Documento base para relevar datos del cliente, requerimientos funcionales (RF), no
              funcionales (RNF) y conformidad preliminar del prototipo en reunión.
            </p>
          </div>

          <div className={styles.docMetaBox}>
            <span className={styles.docOwner}>{freelancerProfile.name}</span>
            <span>{freelancerProfile.contactEmail}</span>
            <span>Argentina (GMT-3)</span>
          </div>
        </header>

        <ClientMeetingSection brief={brief} onChangeField={setField} />

        <ScopeVisionSection
          brief={brief}
          onChangeField={setField}
          onToggleSolutionKind={toggleSolutionKind}
        />

        <RequirementsSection
          brief={brief}
          onChangeField={setField}
          onAddRequirement={addRequirement}
          onUpdateRequirement={updateRequirement}
          onRemoveRequirement={removeRequirement}
          onToggleNonFunctionalFlag={toggleNonFunctionalFlag}
        />

        <PrototypeSignoffSection
          brief={brief}
          resetVersion={resetVersion}
          onChangeField={setField}
          onUpdateSignature={updateSignature}
        />
      </main>
    </div>
  );
}

export default DiscoverySheetPage;
