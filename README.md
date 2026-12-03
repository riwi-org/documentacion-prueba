# Catálogo de componentes HTML

Catálogo de componentes HTML semántico con estilos, pensado para practicar y comparar implementaciones en **CSS vanilla**, **Bootstrap** y **Tailwind CSS**. Cada componente muestra una vista previa en vivo junto a su código fuente, que puedes copiar y adaptar.

## Stack

- [Vite](https://vite.dev/): servidor de desarrollo y empaquetado
- [TypeScript](https://www.typescriptlang.org/): lógica del catálogo
- [pnpm](https://pnpm.io/): gestor de paquetes
- CSS puro para la interfaz del catálogo
- Bootstrap y Tailwind CSS se cargan por CDN dentro de la vista previa
- GitHub Actions para el despliegue en GitHub Pages

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior
- [pnpm](https://pnpm.io/installation) 9 o superior

## Inicialización

Este proyecto se creó con los siguientes comandos:

```bash
pnpm create vite catalogo --template vanilla-ts
cd catalogo
pnpm install
```

## Scripts disponibles

```bash
pnpm dev      # Servidor de desarrollo en http://localhost:5173
pnpm build    # Genera la versión de producción en dist/
pnpm preview  # Sirve localmente la carpeta dist/
```

## Estructura

```
catalogo/
├── src/
│   ├── components/   # Un directorio por componente, con vanilla.html, bootstrap.html y tailwind.html
│   ├── guides/       # Guías de instalación y conceptos
│   ├── config/       # Definición del sidebar
│   ├── lib/          # Carga de archivos y router
│   ├── views/        # Vistas del catálogo
│   ├── main.ts
│   └── style.css
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Agregar un componente

1. Crea una carpeta en `src/components/` con el nombre del componente.
2. Agrega tres archivos: `vanilla.html`, `bootstrap.html` y `tailwind.html`.
3. Registra el componente en `src/config/nav.ts`.

El código que se muestra en el catálogo se lee directamente de estos archivos, así que no hay que duplicarlo.

## Despliegue

El proyecto se publica en GitHub Pages mediante GitHub Actions. Cada push a la rama principal ejecuta `pnpm build` y publica la carpeta `dist/`.

## Licencia

Uso libre para fines educativos.