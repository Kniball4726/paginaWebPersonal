export interface NavItem {
  readonly id: string;
  readonly href: string;
  readonly label: string;
}

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { id: 'servicios', href: '#servicios', label: 'Servicios' },
  { id: 'proyectos', href: '#proyectos', label: 'Proyectos' },
  { id: 'proceso', href: '#proceso', label: 'Proceso' },
  { id: 'contacto', href: '#contacto', label: 'Contacto' },
  { id: 'canales', href: '#canales', label: 'Canales' },
];

export const TRACKED_SECTION_IDS: readonly string[] = PRIMARY_NAV_ITEMS.map((item) => item.id);
