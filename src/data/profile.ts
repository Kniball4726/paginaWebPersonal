import {
  assertValidFreelancerProfile,
  buildMailtoHref,
  type FreelancerProfile,
} from '../domain/profile';

const CONTACT_EMAIL = 'glrd4726ml@gmail.com';

/**
 * Fuente centralizada de contenido personal del sitio.
 * Edita este archivo para actualizar datos de contacto, disponibilidad o enlaces
 * sin modificar componentes de interfaz.
 */
export const freelancerProfile: FreelancerProfile = assertValidFreelancerProfile({
  name: 'Gregory Rodriguez',
  brandLabel: 'Gregory Rodriguez',
  role: 'Desarrollo Full-Stack y Software a Medida',
  availability: 'available',
  eyebrow: 'Desarrollo de software web y de escritorio desde Argentina',
  headline: 'Software a medida, web y de escritorio diseñado para operar con precisión.',
  subheadline:
    'Desarrollo aplicaciones web, aplicaciones de escritorio y sistemas a medida adaptados al stack que prefieras o al ecosistema que tu equipo ya utiliza, con arquitectura modular y entregas verificables.',
  specialties: [
    'Aplicaciones web full-stack rápidas, accesibles y listas para producción',
    'Aplicaciones de escritorio multiplataforma para flujos internos y trabajo diario',
    'Software a medida adaptado al lenguaje, framework y stack que prefieras',
  ],
  facts: [
    { label: 'Ubicación', value: 'Argentina (GMT-3)' },
    { label: 'Modalidad', value: 'Remoto para LATAM, EE. UU. y Europa' },
    { label: 'Respuesta', value: 'En menos de 24 horas hábiles' },
  ],
  contactEmail: CONTACT_EMAIL,
  primaryCta: {
    label: 'Escribir sobre un proyecto',
    href: '#contacto',
    external: false,
  },
  socialLinks: [
    {
      id: 'email',
      label: CONTACT_EMAIL,
      href: buildMailtoHref(CONTACT_EMAIL),
      external: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/Kniball4726',
      external: true,
    },
  ],
});
