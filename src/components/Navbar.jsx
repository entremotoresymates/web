import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Inicio',    href: '/' },
  { label: 'Nosotros',  href: '/#nosotros' },
  { label: 'Videos',    href: '/#videos' },
  { label: 'Contacto',  href: '/#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen]         = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    if (href.startsWith('/#')) {
      const id = href.slice(2)
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#1A1A1A]/95 backdrop-blur-md border-b border-marron-oscuro/40 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <span className="font-display text-xl italic text-crema group-hover:text-marron-claro transition-colors">
            Entre Motores
          </span>
          <span className="text-marron-claro font-display text-xl italic">y Mates</span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-sm text-crema/70 hover:text-marron-claro transition-colors tracking-wide"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA desktop */}
        <a
          href="/#prestame-el-auto"
          onClick={(e) => { e.preventDefault(); handleNav('/#prestame-el-auto') }}
          className="hidden md:inline-flex btn-primary text-sm"
        >
          Prestame tu auto
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-crema p-1"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-[#1A1A1A]/98 backdrop-blur-md border-t border-marron-oscuro/30 px-4 py-6"
          >
            <ul className="flex flex-col gap-4 mb-6">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <button
                    onClick={() => handleNav(link.href)}
                    className="w-full text-left text-crema/80 hover:text-marron-claro py-1 text-lg font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleNav('/#prestame-el-auto')}
              className="btn-primary w-full justify-center"
            >
              Prestame tu auto
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
