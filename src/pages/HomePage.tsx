import { useState } from 'react';
import { workProcessSteps } from '../data/process';
import { freelancerProfile } from '../data/profile';
import { featuredProjects, PERSONAL_GITHUB_URL } from '../data/projects';
import { serviceOfferings } from '../data/services';
import type { DevelopmentType } from '../domain/inquiryForm';
import type { ProcessStep } from '../domain/process';
import type { FreelancerProfile } from '../domain/profile';
import type { ProjectCaseStudy } from '../domain/projects';
import type { ServiceOffering } from '../domain/services';
import type { ThemeMode } from '../domain/theme';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';
import type { ClipboardWriter } from '../services/clipboard';
import type { InquiryDeliveryFn } from '../services/inquiryDelivery';
import type { ThemeStorageAdapter } from '../services/themeStorage';
import { FuturisticBackdrop } from '../components/background/FuturisticBackdrop';
import { ContactSection } from '../components/contact/ContactSection';
import { HeroSection } from '../components/hero/HeroSection';
import { TRACKED_SECTION_IDS } from '../components/layout/navigation';
import { SiteFooter } from '../components/layout/SiteFooter';
import { SiteHeader } from '../components/layout/SiteHeader';
import { ProcessSection } from '../components/process/ProcessSection';
import { ProjectsSection } from '../components/projects/ProjectsSection';
import { ServicesSection } from '../components/services/ServicesSection';
import styles from './HomePage.module.css';

interface HomePageProps {
  readonly profile?: FreelancerProfile;
  readonly services?: readonly ServiceOffering[];
  readonly projects?: readonly ProjectCaseStudy[];
  readonly processSteps?: readonly ProcessStep[];
  readonly clipboard?: ClipboardWriter;
  readonly deliverInquiry?: InquiryDeliveryFn;
  readonly initialTheme?: ThemeMode;
  readonly themeStorage?: ThemeStorageAdapter;
  readonly onOpenDiscovery?: () => void;
}

export function HomePage({
  profile = freelancerProfile,
  services = serviceOfferings,
  projects = featuredProjects,
  processSteps = workProcessSteps,
  clipboard,
  deliverInquiry,
  initialTheme,
  themeStorage,
  onOpenDiscovery,
}: HomePageProps) {
  const { theme, toggleTheme } = useTheme({
    initialTheme,
    storage: themeStorage,
  });
  const [selectedDevelopmentType, setSelectedDevelopmentType] = useState<
    DevelopmentType | undefined
  >(undefined);
  const activeSection = useActiveSection(TRACKED_SECTION_IDS);
  const githubHref = profile.socialLinks.find((link) => link.id === 'github')?.href;

  return (
    <div className={styles.page}>
      <FuturisticBackdrop theme={theme} activeSection={activeSection} />
      <div className={styles.contentLayer}>
        <SiteHeader
          brandLabel={profile.brandLabel}
          role={profile.role}
          primaryCta={profile.primaryCta}
          theme={theme}
          onToggleTheme={toggleTheme}
          activeSection={activeSection}
        />
        <main id="contenido-principal" className={styles.main}>
          <HeroSection profile={profile} theme={theme} clipboard={clipboard} />
          <ServicesSection
            offerings={services}
            contactEmail={profile.contactEmail}
            onSelectService={setSelectedDevelopmentType}
          />
          <ProjectsSection
            projects={projects}
            githubHref={githubHref ?? PERSONAL_GITHUB_URL}
            onSelectCategory={setSelectedDevelopmentType}
          />
          <ProcessSection steps={processSteps} githubHref={githubHref} />
          <ContactSection
            contactEmail={profile.contactEmail}
            selectedDevelopmentType={selectedDevelopmentType}
            clipboard={clipboard}
            deliverInquiry={deliverInquiry}
          />
        </main>
        <SiteFooter
          ownerName={profile.name}
          socialLinks={profile.socialLinks}
          onOpenDiscovery={onOpenDiscovery}
        />
      </div>
    </div>
  );
}
