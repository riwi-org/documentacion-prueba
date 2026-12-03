export type StyleName = 'vanilla' | 'bootstrap' | 'tailwind';

export const styles: StyleName[] = ['vanilla', 'bootstrap', 'tailwind'];

export const styleLabels: Record<StyleName, string> = {
  vanilla: 'CSS vanilla',
  bootstrap: 'Bootstrap',
  tailwind: 'Tailwind CSS',
};

// Vite lee cada .html como texto en build time (?raw).
// Al editar un archivo de components/, el catálogo se actualiza solo.
const files = import.meta.glob<string>('../components/*/*.html', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function getComponentSource(component: string, style: StyleName): string | undefined {
  return files[`../components/${component}/${style}.html`];
}