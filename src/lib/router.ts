// Router por hash. Formato de ruta: #/components/tabla?style=bootstrap

export type RouteHandler = (path: string, params: URLSearchParams) => void;

export function startRouter(handler: RouteHandler): void {
  const run = () => {
    const raw = window.location.hash.replace(/^#\/?/, '');
    const [path = '', query = ''] = raw.split('?');
    handler(path || 'components/tabla', new URLSearchParams(query));
  };

  window.addEventListener('hashchange', run);
  run();
}

export function navigate(path: string, params?: Record<string, string>): void {
  const query = params ? `?${new URLSearchParams(params).toString()}` : '';
  window.location.hash = `/${path}${query}`;
}