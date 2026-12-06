import type { DevelopmentType } from '../../domain/inquiryForm';
import type { ClipboardWriter } from '../../services/clipboard';
import type { InquiryDeliveryFn } from '../../services/inquiryDelivery';
import { ProjectInquiryForm } from './ProjectInquiryForm';
import styles from './ContactSection.module.css';

interface ContactSectionProps {
  readonly contactEmail: string;
  readonly selectedDevelopmentType?: DevelopmentType;
  readonly clipboard?: ClipboardWriter;
  readonly deliverInquiry?: InquiryDeliveryFn;
}

export function ContactSection({
  contactEmail,
  selectedDevelopmentType,
  clipboard,
  deliverInquiry,
}: ContactSectionProps) {
  return (
    <section id="contacto" className={styles.section} aria-labelledby="contact-heading">
      <div className={styles.layout}>
        <div className={styles.introColumn}>
          <h2 id="contact-heading" className={styles.heading}>
            Cuéntame qué quieres construir
          </h2>
          <p className={styles.description}>
            Elige el tipo de desarrollo, la etapa y el plazo estimado para preparar tu consulta en
            menos de un minuto. Trabajo en aplicaciones web, de escritorio y software a medida en el
            stack que prefieras.
          </p>
          <p className={styles.directHint}>
            ¿Prefieres escribir sin formulario? Escríbeme directo a{' '}
            <a className={styles.directEmail} href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
            .
          </p>
        </div>

        <div className={styles.formColumn}>
          <ProjectInquiryForm
            recipientEmail={contactEmail}
            selectedDevelopmentType={selectedDevelopmentType}
            clipboard={clipboard}
            deliverInquiry={deliverInquiry}
          />
        </div>
      </div>
    </section>
  );
}
