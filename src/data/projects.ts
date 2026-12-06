import { assertValidProjectCatalog, type ProjectCaseStudy } from '../domain/projects';

export const PERSONAL_GITHUB_URL = 'https://github.com/kniball4726';

/**
 * Catálogo centralizado de proyectos y casos técnicos destacados.
 * Para publicar nuevos repositorios, agrega un elemento aquí sin modificar los componentes UI.
 */
export const featuredProjects: readonly ProjectCaseStudy[] = assertValidProjectCatalog([
  {
    id: 'personal-optical-site',
    title: 'Sitio personal y sistema de diseño óptico',
    category: 'web',
    status: 'live',
    year: '2026',
    visualVariant: 'optical-web',
    summary:
      'Plataforma personal y asistente de consultas diseñada y desarrollada desde cero con arquitectura modular por capas, escena 3D en Three.js con carga diferida y accesibilidad WCAG 2.2 AA.',
    challenge:
      'Presentar servicios web, de escritorio y software a medida con una estética técnica distintiva sin sacrificar velocidad de carga, legibilidad en modo claro/oscuro ni accesibilidad.',
    solution:
      'Design tokens nativos con CSS Modules, escena WebGL reactiva al scroll aislada en chunk diferido con degradación silenciosa, y desarrollo guiado por especificaciones (SDD) cubierto con pruebas automatizadas.',
    highlights: [
      'Escena 3D diferida en Three.js sincronizada con tema y scroll respetando prefers-reduced-motion',
      'Soporte dual claro/oscuro sin destello inicial (anti-FOUC) y contraste WCAG 2.2 AA',
      'Asistente interactivo de consulta con envío remoto configurable y fallback local seguro',
    ],
    stack: ['React 19', 'TypeScript', 'Three.js', 'CSS Modules', 'Vitest'],
    repositoryUrl: 'https://github.com/Kniball4726/paginaWebPersonal',
  },
  {
    id: 'depo-pasteur-api',
    title: 'DepoPasteurAPI — Backend REST para gestión de depósito',
    category: 'custom',
    status: 'live',
    year: '2026',
    visualVariant: 'system-architecture',
    summary:
      'API REST en TypeScript estricto diseñada bajo Spec-Driven Development para la gestión, trazabilidad y seguimiento de pedidos de un depósito comercial.',
    challenge:
      'Centralizar el ciclo de vida de pedidos, comprobantes adjuntos y auditoría operativa con control de acceso por roles, seguridad de sesiones y operación confiable en producción.',
    solution:
      'Arquitectura modular por dominio (auth, users, pedidos, storages y logs) guiada por OpenAPI, con máquina de estados, JWT con revocación de sesiones, almacenamiento desacoplado local/S3-R2 y observabilidad estructurada con Pino.',
    highlights: [
      'Autenticación JWT con RBAC (operario/admin), rate limiting y revocación global de sesiones',
      'Almacenamiento privado desacoplado (local o AWS S3 / Cloudflare R2) con validación MIME y borrado protegido',
      'Contrato OpenAPI verificado, Docker Compose, liveness/readiness (/health, /ready) y pruebas unitarias, de contrato e integración',
    ],
    stack: ['Node.js', 'TypeScript', 'Express 5', 'MongoDB', 'OpenAPI', 'Docker'],
    repositoryUrl: 'https://github.com/Kniball4726/DepoPasteurAPI',
  },
  {
    id: 'stock-agent',
    title: 'StockAgent — Sistema de escritorio y red local para inventario',
    category: 'desktop',
    status: 'live',
    year: '2026',
    visualVariant: 'desktop-tool',
    summary:
      'Plataforma híbrida de escritorio nativo y servidor LAN/PWA offline-first para control, auditoría y descuento de stock en tiempo real a partir de remitos PDF y planillas Excel.',
    challenge:
      'Coordinar múltiples puestos de trabajo y escáneres de depósito sobre un mismo inventario sin inconsistencias, tolerando cortes de Wi-Fi y operando desde Windows y dispositivos móviles.',
    solution:
      'Arquitectura SQLite-first (WAL) con Flet, FastAPI y ejecutables nativos con System Tray en Windows, control de acceso por roles (IAM), cola de escaneo offline y cliente móvil complementario en Flutter.',
    highlights: [
      'Ejecución dual como aplicación de escritorio (.exe + System Tray en Windows) y servidor LAN HTTPS con PWA offline-first',
      'Control de acceso por roles (PBKDF2), procesamiento automatizado de remitos PDF/Excel y búfer local ante microcortes de red',
      'Suite amplia de pruebas automatizadas en pytest, análisis estático con Ruff, CI/CD y cliente móvil en Flutter',
    ],
    stack: ['Python', 'Flet', 'FastAPI', 'SQLite', 'Flutter', 'Pytest'],
    repositoryUrl: 'https://github.com/Kniball4726/Agentes',
  },
]);
