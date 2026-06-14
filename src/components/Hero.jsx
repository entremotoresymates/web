import { motion } from "framer-motion";
import { Youtube, ChevronDown } from "lucide-react";
import { CHANNEL } from "@/data/channel";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Fondo: gradiente oscuro con textura sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-marron-oscuro via-[#2A1200] to-[#1A1A1A]" />

      {/* Patrón de líneas sutiles — evoca velocidad */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            -55deg,
            #C47A3A 0px,
            #C47A3A 1px,
            transparent 1px,
            transparent 60px
          )`,
        }}
      />

      {/* Viñeta */}
      <div
        className="absolute inset-0 bg-radial-vignette pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, #1A1A1A 100%)",
        }}
      />

      {/* Contenido */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.p {...fadeUp(0.1)} className="section-tag mb-6">
          Canal argentino de autos
        </motion.p>

        {/* Título principal — usa estilo del logo */}
        <motion.h1
          {...fadeUp(0.25)}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-6"
        >
          <span className="text-crema">Entre Motores</span>
          <br />
          <span className="italic text-marron-claro">y Mates</span>
        </motion.h1>

        {/* Línea divisoria animada */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="h-px bg-gradient-to-r from-transparent via-marron-claro to-transparent mb-8 origin-center"
        />

        {/* Bajada */}
        <motion.p
          {...fadeUp(0.45)}
          className="text-crema/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          {CHANNEL.description}
        </motion.p>

        {/* CTAs */}
        <motion.div
          {...fadeUp(0.6)}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href={CHANNEL.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Youtube size={18} />
            Ver el canal
          </a>
          <button
            onClick={() =>
              document
                .getElementById("prestame-el-auto")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="btn-outline"
          >
            Prestame tu auto
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.75)}
          className="flex justify-center gap-10 mt-30"
        >
          {Object.entries(CHANNEL.stats).map(([key, val]) => (
            <div key={key} className="text-center">
              <p className="font-display text-3xl text-marron-claro">{val}</p>
              <p className="text-crema/50 text-xs tracking-widest uppercase mt-1">
                {key}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-crema/30"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
