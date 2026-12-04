# Idea 01 — Anime/Manga Swipe Tracker

- **Estado:** `idea`
- **Repo futuro sugerido:** `GloodBuster/anime-swipe`
- **Puerto local reservado:** `5175`
- **Categoría:** Entretenimiento / Tracker interactivo

---

## 1. Problema y Visión

Cuando llevas años viendo anime o leyendo manga, llevar tu lista al día en plataformas tradicionales (MyAnimeList, AniList) puede resultar pesado y aburrido porque exige buscar uno por uno y llenar formularios.

La idea es crear una app **rápida, entretenida y adictiva** para marcar animes y mangas como vistos/leídos de dos maneras complementarias:
1. **Modo Swipe (estilo Tinder):** Se muestran tarjetas visuales (portada, título, año, género, sinopsis breve) y deslizas para clasificar en segundos. Ideal para ponerse al día con cientos de títulos sin aburrirse.
2. **Modo Búsqueda rápida:** Buscador instantáneo para encontrar un anime/manga específico y marcarlo en 1 toque.

---

## 2. Funcionalidades Core (MVP)

- **Selector de tipo:** Anime, Manga o ambos.
- **Deck de tarjetas con gestos Swipe (móvil + desktop/teclado):**
  - **Derecha:** Visto / Leído.
  - **Izquierda:** No visto / Saltar.
  - **Arriba:** Pendiente / Watchlist (quiero verlo/leerlo).
  - **Botón deshacer (`Undo`)** por si deslizas mal.
- **Valoración rápida según cuánto te gustó:**
  - Al marcar como visto/leído (o como gesto/tier rápido), permitir clasificar el gusto sin fricción: por ejemplo *Obra Maestra / Me encantó / Bueno / Meh / Drop* o escala rápida 1–10 / estrellas.
- **Filtros del deck inteligente:**
  - Alimentar el mazo por popularidad ("Top históricos"), por década/temporada, o por género para que aparezcan primero los títulos que más probablemente hayas visto.
- **Buscador rápido + Mi Lista:**
  - Vista de tu colección marcada, filtrable por estado y nivel de gusto, con estadísticas simples (total vistos, géneros favoritos).

---

## 3. Ideas y Extras para Fase 2

- **Sincronización con cuenta externa:** Importar/exportar lista con **AniList OAuth** (para no duplicar listas existentes y evitar mostrar en el swipe animes que ya tienes marcados).
- **Modo "Vs / Torneo" o Tier List visual** para ordenar tus favoritos.
- **Compartir perfil / resumen visual** (tipo "Mi Top Anime").

---

## 4. Notas Técnicas Preliminares (para investigar cuando toque)

- **APIs de catálogo gratuitas:**
  - **AniList GraphQL API** (recomendación principal: cubre Anime + Manga, portadas de alta calidad, sin API key para lecturas y soporta OAuth oficial si luego sincronizamos listas).
  - **Jikan API (MyAnimeList)** como alternativa o respaldo.
- **Interacción y UX:**
  - Gestos drag + rotación + física *spring* (`motion/react`) con soporte táctil en móvil y atajos de teclado (`←`, `→`, `↑`, `Z` para deshacer) en PC.
- **Persistencia:**
  - MVP local (`IndexedDB` / `localStorage` + exportar/importar JSON) y opcionalmente backend/auth (Supabase o AniList OAuth) si se quiere sincronizar entre PC y teléfono.

---

## 5. Preguntas abiertas para definir antes de programar
- ¿El sistema de valoración después de hacer swipe a "Visto" prefieres que sea inmediato (un mini-selector flotante de 4–5 niveles que no rompa el ritmo) o opcional desde tu lista?
- ¿Quieres iniciar 100% sin login (datos locales + export JSON) o conectar directo con AniList desde el día 1?
