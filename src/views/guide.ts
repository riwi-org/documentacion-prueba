export function renderGuide(app: HTMLElement, title: string): void {
  app.innerHTML = `
    <header class="page-header">
      <h2>${title}</h2>
    </header>
    <p>Contenido en construcción.</p>
  `;
}
 
export function renderNotFound(app: HTMLElement): void {
  app.innerHTML = `
    <header class="page-header">
      <h2>Página no encontrada</h2>
    </header>
    <p>La ruta solicitada no existe. Usa el menú lateral para navegar.</p>
  `;
}
 