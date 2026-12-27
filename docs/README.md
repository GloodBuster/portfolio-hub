# Ecosistema GloodBuster — Mapa del Workspace y Backlog

Este documento centraliza la estructura del workspace multi-repositorio en `portfolio/`, las convenciones de puertos locales y el índice de fichas de proyectos e ideas.

## Estructura del Workspace

```text
portfolio/
├── portfolio.code-workspace     # Abrir todo el ecosistema en VS Code / Cursor / Antigravity
├── portfolio-hub/               # [REPO] Hub central + documentación de ideas (puerto 5170)
├── motion-party-games/          # [REPO] Prototipo existente (puertos 5173, 5174, 3001)
├── anime-swipe/                 # [REPO FUTURO] Anime/Manga Swipe Tracker (puerto 5175)
└── yt-to-spotify/               # [REPO FUTURO] YouTube → Spotify Matcher (puerto 5176)
```

## Mapa de Dominios y Puertos Locales (Convención)

| Proyecto | Repo | Dominio objetivo | Puerto(s) Local(es) | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **GloodBuster Hub** | `portfolio-hub` | `https://gloodbuster.dev` | `http://localhost:5170` | En vivo |
| **Motion & Party Games** | `motion-party-games` | `https://motion.gloodbuster.dev` | `https://localhost:5173` (Host), `5174` (Mando), `3001` (WS) | En vivo (Prototipo MVP) |
| **Anime/Manga Swipe Tracker** | `anime-swipe` | `https://anime.gloodbuster.dev` | `http://localhost:5175` | Idea documentada |
| **YouTube → Spotify Matcher** | `yt-to-spotify` | `https://music.gloodbuster.dev` | `http://127.0.0.1:5176` | En vivo (MVP v1) |
| **Anime AR Techniques** | `anime-ar-jutsu` | `https://ar.gloodbuster.dev` | `http://localhost:5179` | Idea documentada |

## Índice de Ideas y Fichas

1. [01 — Anime/Manga Swipe Tracker](./ideas/01-anime-manga-swipe.md)
2. [02 — Motion & Party Games](./ideas/02-motion-party-games.md)
3. [03 — YouTube → Spotify Song Matcher](./ideas/03-yt-to-spotify.md)
4. [04 — Anime AR Techniques (Jutsu / Domain Hand Tracking)](./ideas/04-anime-ar-jutsu.md)

## Cómo agregar un nuevo proyecto al ecosistema
1. Crear su ficha en `docs/ideas/0X-nombre-proyecto.md`.
2. Registrar el proyecto en `src/data/projects.ts` (automáticamente aparecerá en el Hub, filtros y Command Palette `Ctrl + K`).
3. Cuando empiece el desarrollo, crear su repo hermano en `portfolio/<nombre-repo>/` y añadir la carpeta a `portfolio.code-workspace`.
