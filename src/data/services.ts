import { assertValidServiceCatalog, type ServiceOffering } from '../domain/services';

/**
 * Catálogo centralizado de servicios de desarrollo.
 * Edita este archivo para ajustar alcances, descripciones o entregables
 * sin modificar componentes de interfaz.
 */
export const serviceOfferings: readonly ServiceOffering[] = assertValidServiceCatalog([
  {
    id: 'web-apps',
    category: 'web',
    title: 'Aplicaciones web',
    summary:
      'Sitios, plataformas SaaS, paneles administrativos y APIs rápidas pensadas para escalar en producción sin comprometer accesibilidad ni rendimiento.',
    deliverables: [
      'Interfaces modernas, responsive y accesibles',
      'Backends, APIs REST y modelado de bases de datos',
      'Despliegue, pruebas automatizadas y mantenimiento evolutivo',
    ],
    inquirySubject: 'Consulta: Aplicación web — Gregory Rodriguez',
  },
  {
    id: 'desktop-apps',
    category: 'desktop',
    title: 'Aplicaciones de escritorio',
    summary:
      'Software de escritorio ágil para Windows, macOS o Linux orientado a operación diaria, trabajo offline e integración directa con archivos o herramientas locales.',
    deliverables: [
      'Herramientas nativas o multiplataforma (Electron, Tauri, .NET o Python)',
      'Persistencia local, sincronización y rendimiento fluido',
      'Instaladores listos para distribución interna o comercial',
    ],
    inquirySubject: 'Consulta: Aplicación de escritorio — Gregory Rodriguez',
  },
  {
    id: 'custom-software',
    category: 'custom',
    title: 'Software a medida',
    summary:
      'Sistemas diseñados alrededor de los flujos reales de tu negocio: automatizaciones, paneles internos e integraciones entre servicios sin atarte a plantillas rígidas.',
    deliverables: [
      'Análisis de requerimientos y arquitectura modular orientada al dominio',
      'Integración con APIs de terceros, ERPs y flujos existentes',
      'Código limpio, documentado y fácil de transferir a tu equipo',
    ],
    inquirySubject: 'Consulta: Software a medida — Gregory Rodriguez',
  },
  {
    id: 'flexible-stack',
    category: 'stack',
    title: 'En el stack que prefieras',
    summary:
      'Me adapto a la base tecnológica que ya usa tu equipo o te ayudo a elegir la combinación más pragmática según presupuesto, plazos y mantenimiento a largo plazo.',
    deliverables: [
      'JavaScript / TypeScript (React, Node.js, Vite, Next.js), Python, C# / .NET, Go o Java',
      'Bases de datos SQL y NoSQL, contenedores e infraestructura en la nube',
      'Integración directa sobre repositorios existentes o proyectos desde cero',
    ],
    stackGroups: [
      {
        label: 'Web y frontend',
        items: ['TypeScript', 'React', 'Next.js', 'Vite'],
      },
      {
        label: 'Backend y APIs',
        items: ['Node.js', 'Python', 'C# / .NET', 'Go', 'Java'],
      },
      {
        label: 'Escritorio',
        items: ['Electron', 'Tauri', '.NET', 'Python'],
      },
      {
        label: 'Datos e infraestructura',
        items: ['PostgreSQL', 'SQL / NoSQL', 'Docker', 'Cloud'],
      },
    ],
    inquirySubject: 'Consulta: Desarrollo en stack específico — Gregory Rodriguez',
  },
]);
