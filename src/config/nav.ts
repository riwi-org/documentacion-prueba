export interface NavItem {
  title: string;
  route: string;
}

export interface NavSection {
  title: string;
  items: NavItem[];
}

// Cada ruta apunta a un componente (components/<nombre>) o a una guía (guides/<nombre>).
export const navSections: NavSection[] = [
  {
    title: 'Componentes',
    items: [
      { title: 'Tabla responsive', route: 'components/tabla' },
      { title: 'Formulario', route: 'components/form' },
      { title: 'Hero', route: 'components/hero' },
    ],
  },
  {
    title: 'Guías',
    items: [],
  },
];