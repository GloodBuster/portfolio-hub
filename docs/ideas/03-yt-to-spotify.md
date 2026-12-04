# Idea 03 — YouTube → Spotify Song Matcher & Playlist Adder

- **Estado:** `idea`
- **Repo futuro sugerido:** `GloodBuster/yt-to-spotify`
- **Puerto local reservado:** `5176`
- **Categoría:** Música / Productividad / Integraciones API

---

## 1. Problema y Visión

Cuando descubres una canción en YouTube (un tema suelto, un opening/ending de anime, un AMV o un mix), buscarla manualmente en Spotify, verificar cuál es la versión correcta y añadirla a tu playlist es tedioso.

La idea es una aplicación web donde **pegas un link de YouTube**, la app **identifica la canción**, la **busca automáticamente en Spotify** y, conectada a tu cuenta de Spotify, te permite **agregarla en 1 clic a la playlist que elijas**, indicándote al instante **si ya la tienes guardada o agregada**.

---

## 2. Funcionalidades Core (MVP)

- **Entrada de enlace de YouTube:** Pegar URL de video (`youtube.com/watch?v=...`, `youtu.be/...`, YouTube Music).
- **Identificación inteligente de la canción:**
  - Extraer título, canal, metadata y capítulos del video.
  - Limpiar ruido típico de YouTube (`[Official Video]`, `(Lyrics)`, `4K`, `OP 1`, etc.) y mapear variaciones (ej. títulos romaji/japonés/inglés en openings de anime) para mejorar el match.
- **Búsqueda y previsualización en Spotify:**
  - Mostrar el mejor resultado + candidatos alternativos (por si hay versión TV Size vs. Full, cover vs. original).
  - Previsualización rápida (carátula, artista, duración, enlace a Spotify).
- **Conexión con cuenta de Spotify (OAuth 2.0 PKCE):**
  - Listar tus playlists editables.
  - **Detección de duplicados:** Marcar visualmente con un badge claro si la canción **ya está en la playlist seleccionada** (o en "Canciones que te gustan" / otras de tus playlists).
  - Botón de **1 clic para agregar** (y opción de elegir varias playlists).

---

## 3. Ideas Avanzadas (Evaluar en Fase 2)

### A. Videos recopilatorios de Openings / Endings / Mixes
- **Enfoque por capítulos y descripción (rápido y viable):**
  - Leer los capítulos de YouTube (`00:00 - ...`, `01:32 - ...`), la descripción del video o los comentarios fijados con timestamps para extraer una **lista completa de canciones** de un solo link.
  - Mostrar una tabla de resultados con checkboxes y botón **"Agregar seleccionadas a playlist"** (saltando automáticamente las que ya tienes).
- **Enfoque por reconocimiento de audio (a evaluar coste/complejidad):**
  - Para recopilatorios sin timestamps ni tracklist, evaluar servicios de *audio fingerprinting* (ej. AudD / ACRCloud / Shazam API) sobre segmentos, considerando límites legales/técnicos de descarga de audio de YouTube y costes por petición.

### B. Sección de Descubrimiento / Recomendaciones
- Sugerir canciones nuevas basadas en una playlist seleccionada o en tus artistas/géneros más escuchados.
- **Nota técnica importante:** Spotify ha restringido endpoints clásicos como `/v1/recommendations` y `/v1/audio-features` para aplicaciones nuevas en modo desarrollo. Cuando lleguemos a este proyecto conviene evaluar alternativas sólidas:
  - APIs abiertas de similitud musical (**Last.fm**, **ListenBrainz**, **ReccoBeats**) + resolución en catálogo de Spotify.
  - Motor híbrido (analizar artistas/tracks de tu playlist + recomendaciones asistidas por IA/grafo + verificación real en búsqueda de Spotify).

---

## 4. Notas Técnicas Preliminares (para investigar cuando toque)

- **Autenticación Spotify:** Authorization Code Flow with PKCE (permite operar de forma segura; tener en cuenta las cuotas/modo desarrollo de Spotify Developer Dashboard para cuentas autorizadas).
- **Extracción de datos de YouTube:** YouTube Data API v3 (gratuita con cuota generosa para metadata, título, descripción y comentarios) para evitar bloqueos de scraping.
- **Arquitectura sugerida:** Frontend React + pequeño backend/Edge Functions (para ocultar la API key de YouTube Data API, parsear tracklists y evitar problemas de CORS).

---

## 5. Preguntas abiertas para definir antes de programar
- ¿El uso inicial será personal (tu cuenta + amigos autorizados en modo desarrollo de Spotify) o con intención de abrirlo al público general?
- Para openings/endings japoneses, ¿prefieres priorizar versión **Full** frente a **TV Size** automáticamente?
