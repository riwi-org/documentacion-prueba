import './style.css';
import { navSections } from './config/nav';
import { startRouter } from './lib/router';
import { styles, type StyleName } from './lib/loader';
import { renderComponent } from './views/component';
import { renderGuide, renderNotFound } from './views/guide';
 
const nav = document.getElementById('nav')!;
const app = document.getElementById('app')!;
 
function findTitle(path: string): string | undefined {
  for (const section of navSections) {
    const item = section.items.find((i) => i.route === path);
    if (item) return item.title;
  }
  return undefined;
}
 
function renderNav(current: string): void {
  nav.innerHTML = navSections
    .map(
      (section) => `
        <div class="nav-section">
          <h2 class="nav-section__title">${section.title}</h2>
          <ul>
            ${
              section.items.length === 0
                ? '<li class="nav-empty">Próximamente</li>'
                : section.items
                    .map(
                      (item) => `
                <li>
                  <a href="#/${item.route}" class="${item.route === current ? 'active' : ''}"
                     ${item.route === current ? 'aria-current="page"' : ''}>${item.title}</a>
                </li>`,
                    )
                    .join('')
            }
          </ul>
        </div>`,
    )
    .join('');
}
 
startRouter((path, params) => {
  const requested = params.get('style') ?? '';
  const style: StyleName = (styles as string[]).includes(requested)
    ? (requested as StyleName)
    : 'vanilla';
 
  renderNav(path);
 
  const title = findTitle(path);
 
  if (path.startsWith('components/') && title) {
    renderComponent(app, path, title, style);
  } else if (path.startsWith('guides/') && title) {
    renderGuide(app, title);
  } else {
    renderNotFound(app);
  }
});
 