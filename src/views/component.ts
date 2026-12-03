import { getComponentSource, styleLabels, styles, type StyleName } from '../lib/loader';
import { navigate } from '../lib/router';
 
export function renderComponent(
  app: HTMLElement,
  path: string,
  title: string,
  style: StyleName,
): void {
  const name = path.split('/')[1];
  const source = getComponentSource(name, style) ?? '<!-- Versión no disponible -->';
 
  const options = styles
    .map((s) => `<option value="${s}" ${s === style ? 'selected' : ''}>${styleLabels[s]}</option>`)
    .join('');
 
  app.innerHTML = `
    <header class="page-header">
      <h2>${title}</h2>
      <label class="style-picker">
        Estilo
        <select id="style-select">${options}</select>
      </label>
    </header>
 
    <div class="component-view">
      <section class="preview" aria-label="Vista previa">
        <iframe title="Vista previa de ${title}" sandbox="allow-scripts"></iframe>
      </section>
 
      <section class="code" aria-label="Código fuente">
        <div class="code__bar">
          <span>${style}.html</span>
          <button type="button" id="copy-btn">Copiar</button>
        </div>
        <pre><code id="code-block"></code></pre>
      </section>
    </div>
  `;
 
  const iframe = app.querySelector<HTMLIFrameElement>('iframe')!;
  iframe.srcdoc = source;
 
  const codeBlock = app.querySelector<HTMLElement>('#code-block')!;
  codeBlock.textContent = source;
 
  const select = app.querySelector<HTMLSelectElement>('#style-select')!;
  select.addEventListener('change', () => {
    navigate(path, { style: select.value });
  });
 
  const copyBtn = app.querySelector<HTMLButtonElement>('#copy-btn')!;
  copyBtn.addEventListener('click', async () => {
    await navigator.clipboard.writeText(source);
    copyBtn.textContent = 'Copiado';
    setTimeout(() => (copyBtn.textContent = 'Copiar'), 1500);
  });
}
 