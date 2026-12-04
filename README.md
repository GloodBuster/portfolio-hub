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
