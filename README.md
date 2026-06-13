# Entre Motores y Mates — Web

## Stack

**Frontend:** React 18 + Vite + Tailwind CSS + Framer Motion
**Backend (futuro):** Laravel 11 API REST

## Estructura del proyecto

```
emym-web/
├── src/
│   ├── components/       # Componentes reutilizables (Navbar, Footer, etc.)
│   ├── pages/            # Páginas completas
│   ├── hooks/            # Custom hooks (useYouTube, useContact, etc.)
│   ├── data/             # Datos estáticos (reemplazables por API calls)
│   └── assets/           # Imágenes, íconos
├── public/
└── ...config files
```

## Roadmap de evolución hacia Laravel

### Fase 1 (actual) — Frontend estático
- Web presentación con datos hardcodeados
- Formulario de contacto via EmailJS o Formspree
- Videos via YouTube API (key pública)

### Fase 2 — Laravel API
- `GET /api/videos` — últimos videos (caché de YouTube API)
- `POST /api/contact` — formulario de contacto
- `POST /api/prestame-el-auto` — solicitudes de autos

### Fase 3 — Usuarios y códigos
- `POST /api/auth/register`
- `POST /api/codes/redeem` — canjeo de códigos del video
- `GET /api/merch` — catálogo de productos

## Variables de entorno necesarias

```env
VITE_YOUTUBE_API_KEY=
VITE_YOUTUBE_CHANNEL_ID=
VITE_CONTACT_FORM_ENDPOINT=   # Formspree URL o endpoint Laravel
```

## Instalación

```bash
npm install
npm run dev
```
