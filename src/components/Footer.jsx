import { Youtube, Instagram } from 'lucide-react'
import { CHANNEL } from '@/data/channel'

// TikTok icon (no está en lucide)
function TikTokIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  )
}

const SOCIALS = [
  { label: 'YouTube',   href: CHANNEL.youtube,   icon: Youtube,    color: 'hover:text-red-400' },
  { label: 'Instagram', href: CHANNEL.instagram,  icon: Instagram,  color: 'hover:text-pink-400' },
  { label: 'TikTok',   href: CHANNEL.tiktok,     icon: TikTokIcon, color: 'hover:text-white' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0F0A05] border-t border-marron-oscuro/30 py-14 px-4">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">

          {/* Marca */}
          <div className="text-center md:text-left">
            <p className="font-display text-2xl italic text-crema">
              Entre Motores <span className="text-marron-claro">y Mates</span>
            </p>
            <p className="text-crema/30 text-sm mt-1">Autos desde la pasión.</p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-6">
            {SOCIALS.map(({ label, href, icon: Icon, color }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={`text-crema/40 ${color} transition-colors duration-200`}
              >
                <Icon size={22} />
              </a>
            ))}
          </div>

          {/* Nav rápido */}
          <nav className="flex gap-6">
            {['Nosotros', 'Videos', 'Contacto'].map(item => (
              <button
                key={item}
                onClick={() => document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
                className="text-crema/30 hover:text-crema/70 text-sm transition-colors"
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <div className="h-px bg-white/5 mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-crema/20 text-xs">
          <p>© {new Date().getFullYear()} Entre Motores y Mates. Todos los derechos reservados.</p>
          <p>Hecho con pasión y demasiado mate 🧉</p>
        </div>

      </div>
    </footer>
  )
}
