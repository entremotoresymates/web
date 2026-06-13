import { motion } from 'framer-motion'
import { Youtube, Instagram } from 'lucide-react'
import { CHANNEL } from '@/data/channel'

function TikTokIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

const PLATFORMS = [
  {
    label:    'YouTube',
    desc:     'Videos completos, test drives y especiales',
    handle:   '@EntreMotoresYMates',
    href:     CHANNEL.youtube,
    icon:     Youtube,
    accent:   '#FF4444',
    bg:       'from-red-900/20 to-transparent',
  },
  {
    label:    'Instagram',
    desc:     'Detrás de cámara, reels y stories del día a día',
    handle:   '@entremotoresymates',
    href:     CHANNEL.instagram,
    icon:     Instagram,
    accent:   '#E1306C',
    bg:       'from-pink-900/20 to-transparent',
  },
  {
    label:    'TikTok',
    desc:     'Momentos cortos, ganchos y lo mejor de cada video',
    handle:   '@entremotoresymates',
    href:     CHANNEL.tiktok,
    icon:     TikTokIcon,
    accent:   '#C47A3A',
    bg:       'from-[#C47A3A]/20 to-transparent',
  },
]

export default function Redes() {
  return (
    <section id="contacto" className="bg-crema py-24 px-4">
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-marron-claro text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Seguinos
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-marron-oscuro">
            Estamos en todas<br />
            <span className="italic text-marron-medio">las rutas digitales</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PLATFORMS.map((p, i) => (
            <motion.a
              key={p.label}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`bg-gradient-to-br ${p.bg} bg-marron-oscuro/5 border border-marron-oscuro/10
                         hover:border-marron-claro/30 rounded-2xl p-8 group transition-all duration-300`}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${p.accent}20`, color: p.accent }}
              >
                <p.icon size={22} />
              </div>
              <h3 className="font-semibold text-marron-oscuro text-lg mb-1">{p.label}</h3>
              <p className="text-marron-medio/60 text-xs mb-3">{p.handle}</p>
              <p className="text-marron-medio text-sm leading-snug">{p.desc}</p>
              <p
                className="mt-5 text-xs font-semibold tracking-wide transition-colors"
                style={{ color: p.accent }}
              >
                Ir al perfil →
              </p>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  )
}
