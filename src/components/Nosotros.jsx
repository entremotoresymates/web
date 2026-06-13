import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

function AnimatedSection({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

const VALUES = [
  { emoji: '🔥', label: 'Pasión', desc: 'Se nota que amamos lo que hacemos. En cada video, en cada toma.' },
  { emoji: '🧉', label: 'El Mate', desc: 'Nuestro sello. Siempre está. Es quien nos identifica.' },
  { emoji: '🎙️', label: 'Honestidad', desc: 'Decimos lo que pensamos. Si algo no nos gusta, lo decimos.' },
  { emoji: '🤝', label: 'Comunidad', desc: 'Cada seguidor es alguien con quien nos tomaríamos un mate.' },
]

export default function Nosotros() {
  return (
    <section id="nosotros" className="bg-crema text-marron-oscuro py-24 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <AnimatedSection className="text-center mb-16">
          <p className="text-marron-claro text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Quiénes somos
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-marron-oscuro mb-6">
            Dos amigos, un mate<br />
            <span className="italic text-marron-medio">y muchos kilómetros</span>
          </h2>
          <div className="h-px w-24 bg-marron-claro mx-auto" />
        </AnimatedSection>

        {/* Contenido principal — texto + foto */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-20">

          {/* Texto */}
          <AnimatedSection delay={0.1}>
            <p className="text-marron-medio text-lg leading-relaxed mb-6">
              Somos dos amigos de toda la vida unidos por la misma obsesión: los autos.
              No somos periodistas especializados ni mecánicos de carrera. Somos lo que sos vos:
              gente que mira autos en la calle, que sueña con ciertos modelos y que tiene
              opiniones fuertes sobre qué auto se siente bien y cuál no.
            </p>
            <p className="text-marron-medio text-lg leading-relaxed mb-6">
              La diferencia es que agarramos la cámara, pusimos el mate arriba del capó
              y empezamos a contar lo que sentimos. Sin guión armado. Sin patrocinios que
              nos obliguen a decir lo que no pensamos. Solo nosotros, el auto y la charla.
            </p>
            <p className="text-marron-oscuro font-semibold text-lg">
              Eso somos. Eso hacemos.
            </p>
          </AnimatedSection>

          {/* Foto placeholder — reemplazar con imagen real */}
          <AnimatedSection delay={0.2}>
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-marron-oscuro/10 border-2 border-marron-claro/20">
                {/* 
                  REEMPLAZAR con imagen real:
                  <img src="/images/nosotros.jpg" alt="Entre Motores y Mates" className="w-full h-full object-cover" />
                */}
                <div className="w-full h-full flex flex-col items-center justify-center text-marron-claro/40 gap-3">
                  <span className="text-6xl">📸</span>
                  <p className="text-sm text-center px-8">
                    Reemplazá con una foto de ustedes dos con el mate
                  </p>
                </div>
              </div>
              {/* Detalle decorativo */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-marron-claro/20 -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-full bg-marron-oscuro/10 -z-10" />
            </div>
          </AnimatedSection>
        </div>

        {/* Segunda foto — opcional */}
        <AnimatedSection delay={0.15} className="mb-20">
          <div className="aspect-[16/6] rounded-2xl overflow-hidden bg-marron-oscuro/5 border border-marron-claro/10">
            {/*
              REEMPLAZAR con imagen panorámica (autos, ruta, garage):
              <img src="/images/banner-nosotros.jpg" alt="En acción" className="w-full h-full object-cover" />
            */}
            <div className="w-full h-full flex flex-col items-center justify-center text-marron-claro/30 gap-2">
              <span className="text-4xl">🚗</span>
              <p className="text-sm">Foto panorámica — autos, ruta o garage</p>
            </div>
          </div>
        </AnimatedSection>

        {/* Valores */}
        <AnimatedSection delay={0.2}>
          <p className="text-marron-claro text-xs font-semibold tracking-[0.2em] uppercase mb-8 text-center">
            Nuestros valores
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white/50 rounded-2xl p-6 text-center border border-marron-claro/10
                           hover:border-marron-claro/40 hover:-translate-y-1 transition-all duration-200"
              >
                <span className="text-3xl block mb-3">{v.emoji}</span>
                <p className="font-semibold text-marron-oscuro mb-2">{v.label}</p>
                <p className="text-marron-medio text-sm leading-snug">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>

      </div>
    </section>
  )
}
