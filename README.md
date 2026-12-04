# GloodBuster — Project Hub (`portfolio-hub`)

Página central y lanzador interactivo para el ecosistema de proyectos personales de **GloodBuster**.

## Stack
- **Vite + React 19 + TypeScript**
- **Motion (`motion/react`)** para animaciones físicas y transiciones fluidas
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** + **cmdk** (Command Palette `Ctrl + K`)

## Comandos

```bash
pnpm install
pnpm dev         # Arranca en http://localhost:5170
pnpm typecheck   # Validación estricta de TypeScript
pnpm build       # Build de producción en dist/
pnpm preview     # Previsualización local del build
```

## Despliegue con Docker (Dokploy / Coolify)

El repositorio incluye un `Dockerfile` multi-stage (`node:22-alpine` → `nginx:1.27-alpine`) listo para desplegar en `https://gloodbuster.dev`:
- **Puerto interno del contenedor:** `80`
- **Healthcheck:** `GET /healthz` → `200 ok`
- **Cache optimizado:** assets con hash en caché inmutable (`1 año`) e `index.html` sin caché para actualizaciones inmediatas.

```bash
docker build -t gloodbuster-hub .
docker run -p 8080:80 gloodbuster-hub
```

## Estructura

```text
portfolio-hub/
├── docs/
│   ├── README.md                    # Mapa del workspace, puertos locales y convenciones
│   └── ideas/                       # Fichas detalladas de cada proyecto / idea
│       ├── 01-anime-manga-swipe.md
│       ├── 02-motion-party-games.md
│       └── 03-yt-to-spotify.md
└── src/
    ├── data/projects.ts             # Registro único y tipado de proyectos del ecosistema
    └── ...
```
