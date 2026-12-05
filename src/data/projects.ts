export type ProjectStatus = 'live' | 'prototype' | 'in-dev' | 'idea';
export type EnvMode = 'local' | 'prod';
export type ArtworkId = 'motion-party' | 'anime-swipe' | 'yt-spotify';

export interface ProjectItem {
  id: string;
  slug: string;
  order: string;
  featured?: boolean;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  status: ProjectStatus;
  statusLabel: string;
  category: string;
  tags: string[];
  accent: string;
  glow: string;
  bannerGradient: string;
  artwork: ArtworkId;
  urls: {
    prod?: string;
    local?: string;
    repo?: string;
  };
  localPort?: number;
  ideaDocPath: string;
  highlights: string[];
  nextSteps: string[];
}

export const STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; dotColor: string }
> = {
  live: { label: 'En vivo', dotColor: '#4ade80' },
  prototype: { label: 'Prototipo MVP', dotColor: '#38bdf8' },
  'in-dev': { label: 'En desarrollo', dotColor: '#facc15' },
  idea: { label: 'Idea anotada', dotColor: '#e879f9' },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'motion-party-games',
    slug: 'motion-party-games',
    order: '01',
    featured: true,
    name: 'Motion & Party Games',
    shortName: 'Motion Party',
    tagline:
      'Juegos sociales usando tu teléfono como controlador por movimiento (Bolos 3D MVP).',
    description:
      'Plataforma web tipo Wii Sports / Jackbox: la pantalla principal corre en tu PC o TV y cada jugador se conecta escaneando un QR usando los sensores IMU del móvil vía WebRTC de baja latencia. Ya cuenta con un primer prototipo jugable de Bolos 3D.',
    status: 'prototype',
    statusLabel: 'Prototipo MVP',
    category: 'Gaming · WebRTC',
    tags: ['Three.js', 'Rapier3D', 'WebRTC', 'IMU 60Hz', 'QR'],
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.36)',
    bannerGradient: 'linear-gradient(135deg, #0284c7 0%, #3730a3 55%, #1d4ed8 100%)',
    artwork: 'motion-party',
    urls: {
      prod: 'https://motion.gloodbuster.dev',
      local: 'https://localhost:5173',
      repo: 'https://github.com/GloodBuster/motion-party-games',
    },
    localPort: 5173,
    ideaDocPath: 'docs/ideas/02-motion-party-games.md',
    highlights: [
      'Prototipo MVP jugable de Bolos 3D con física Rapier3D en el navegador',
      'Mando móvil sin app nativa: sensores IMU 60Hz, Wake Lock y feedback háptico',
      'Emparejamiento instantáneo por código QR con WebRTC P2P + WebSocket fallback',
    ],
    nextSteps: [
      'Rediseñar la interfaz completa (Host + Mando móvil) alineada al estilo GloodBuster',
      'Pulir calibración de swing y multijugador por turnos en Bolos 3D',
      'Sumar nuevos minijuegos party (dardos, tenis, reacción rápida)',
    ],
  },
  {
    id: 'anime-swipe',
    slug: 'anime-swipe',
    order: '02',
    name: 'Anime & Manga Swipe',
    shortName: 'Anime Swipe',
    tagline:
      'Marca animes y mangas vistos deslizando al estilo Tinder + puntuación rápida según cuánto te gustó.',
    description:
      'Tracker rápido y entretenido pensado para ponerte al día con cientos de títulos sin formularios aburridos: desliza para marcar como visto/leído, califica cuánto te gustó sin frenar el ritmo y usa búsqueda instantánea cuando quieras marcar un título concreto.',
    status: 'idea',
    statusLabel: 'Idea anotada',
    category: 'Anime & Manga',
    tags: ['Swipe UX', 'AniList API', 'Rating Tiers', 'Mobile-first'],
    accent: '#f472b6',
    glow: 'rgba(244, 114, 182, 0.38)',
    bannerGradient: 'linear-gradient(135deg, #db2777 0%, #9333ea 55%, #6d28d9 100%)',
    artwork: 'anime-swipe',
    urls: {
      local: 'http://localhost:5175',
    },
    localPort: 5175,
    ideaDocPath: 'docs/ideas/01-anime-manga-swipe.md',
    highlights: [
      'Deck estilo Tinder: derecha visto/leído, izquierda saltar, arriba watchlist',
      'Valoración rápida según cuánto te gustó (tiers o escala) sin cortar el flujo',
      'Búsqueda instantánea + filtros por popularidad, década o género',
    ],
    nextSteps: [
      'Conectar catálogo completo de anime y manga vía AniList GraphQL API',
      'Diseñar gestos táctiles fluidos con física spring y atajos de teclado',
      'Evaluar sincronización opcional con cuenta de AniList',
    ],
  },
  {
    id: 'yt-to-spotify',
    slug: 'yt-to-spotify',
    order: '03',
    name: 'YouTube → Spotify',
    shortName: 'YT to Spotify',
    tagline:
      'Pega un link de YouTube, encuentra la canción en Spotify y agrégala a tu playlist en 1 clic.',
    description:
      'Identifica canciones desde videos, recopilatorios con timestamps o playlists enteras de YouTube usando YouTube Data API + Gemini Flash, verifica al instante en qué playlists ya las tienes (incluyendo Me Gusta) y agrégalas en 1 clic.',
    status: 'live',
    statusLabel: 'En vivo',
    category: 'Música · APIs',
    tags: ['Spotify OAuth', 'YouTube API', 'Gemini Flash', 'Hono'],
    accent: '#34d399',
    glow: 'rgba(52, 211, 153, 0.36)',
    bannerGradient: 'linear-gradient(135deg, #059669 0%, #0d9488 55%, #065f46 100%)',
    artwork: 'yt-spotify',
    urls: {
      prod: 'https://music.gloodbuster.dev',
      local: 'http://127.0.0.1:5176',
      repo: 'https://github.com/GloodBuster/yt-to-spotify',
    },
    localPort: 5176,
    ideaDocPath: 'docs/ideas/03-yt-to-spotify.md',
    highlights: [
      'Canción única, recopilatorios con timestamps, tracklist manual y playlists YT en lotes de 20',
      'Detector multi-playlist + guardado directo en ♥ Canciones que te gustan y tus playlists',
      'Prioriza versión Full y soporta títulos japoneses/romaji automáticamente con Gemini',
    ],
    nextSteps: [
      'Fase 2: Sección Descubrir / Recomendaciones híbridas (Gemini + Last.fm)',
      'Evaluar reconocimiento por audio (fingerprinting) para recopilatorios sin tracklist',
    ],
  },
];

export function getActiveUrl(project: ProjectItem, env: EnvMode): string | undefined {
  if (env === 'local') {
    return project.urls.local;
  }
  return project.urls.prod;
}

export function isProjectLaunchable(project: ProjectItem, env: EnvMode): boolean {
  if (project.status === 'idea') return false;
  return Boolean(getActiveUrl(project, env));
}
