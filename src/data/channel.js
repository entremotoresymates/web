// ─────────────────────────────────────────────────────────────
// DATA ESTÁTICA — Fase 1
// En Fase 2, estos datos vienen de Laravel API:
//   GET /api/videos
//   GET /api/channel
// ─────────────────────────────────────────────────────────────

export const CHANNEL = {
  name:        'Entre Motores y Mates',
  tagline:     'Autos desde la pasión.',
  description: 'Somos dos amigos argentinos que salimos a probar autos con el mate en la mano y las ganas de contarte cómo se sienten de verdad. Sin tecnicismos, sin poses. Solo autos y charla.',
  youtube:     'https://www.youtube.com/@EntreMotoresYMates',
  instagram:   'https://www.instagram.com/entremotoresymates',
  tiktok:      'https://www.tiktok.com/@entremotoresymates',
  // En Fase 2: reemplazar con datos de YouTube API
  stats: {
    videos:      '+20',
    seguidores:  '+5K',
    autos:       '+15',
  },
}

// En Fase 2: GET /api/videos?limit=6
// Estructura compatible con respuesta de YouTube API
export const LATEST_VIDEOS = [
  {
    id:        'VIDEO_ID_1',
    title:     'Probamos el Toyota GR86 en ruta — ¿El auto más divertido del mercado?',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_1/maxresdefault.jpg',
    url:       'https://www.youtube.com/watch?v=VIDEO_ID_1',
    duration:  '12:34',
    views:     '8.2K',
    date:      '2024-11-10',
    tag:       'Test Drive',
  },
  {
    id:        'VIDEO_ID_2',
    title:     'Fiat 600e: le damos una chance al auto eléctrico más argentino',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_2/maxresdefault.jpg',
    url:       'https://www.youtube.com/watch?v=VIDEO_ID_2',
    duration:  '15:20',
    views:     '5.1K',
    date:      '2024-11-03',
    tag:       'A Fondo',
  },
  {
    id:        'VIDEO_ID_3',
    title:     'Peugeot 208 GT vs VW Polo GTS — ¿Cuál se siente mejor?',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_3/maxresdefault.jpg',
    url:       'https://www.youtube.com/watch?v=VIDEO_ID_3',
    duration:  '18:45',
    views:     '11.3K',
    date:      '2024-10-27',
    tag:       'Comparativa',
  },
  {
    id:        'VIDEO_ID_4',
    title:     'El Renault 12 de Luis: 50 años y sigue tan fresco como el mate',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_4/maxresdefault.jpg',
    url:       'https://www.youtube.com/watch?v=VIDEO_ID_4',
    duration:  '21:10',
    views:     '9.7K',
    date:      '2024-10-20',
    tag:       'Historia',
  },
  {
    id:        'VIDEO_ID_5',
    title:     'Ford Maverick Híbrida: la pick-up que no sabías que necesitabas',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_5/maxresdefault.jpg',
    url:       'https://www.youtube.com/watch?v=VIDEO_ID_5',
    duration:  '14:02',
    views:     '6.4K',
    date:      '2024-10-13',
    tag:       'Test Drive',
  },
  {
    id:        'VIDEO_ID_6',
    title:     'Chevrolet Tracker RS — Probamos el SUV más vendido de Argentina',
    thumbnail: 'https://img.youtube.com/vi/VIDEO_ID_6/maxresdefault.jpg',
    url:       'https://www.youtube.com/watch?v=VIDEO_ID_6',
    duration:  '16:38',
    views:     '13.1K',
    date:      '2024-10-06',
    tag:       'Test Drive',
  },
]

// En Fase 2: POST /api/prestame-el-auto
export const CAR_SUBMISSION_ENDPOINT = '/api/prestame-el-auto'

// En Fase 2: POST /api/contact
export const CONTACT_ENDPOINT = '/api/contact'
