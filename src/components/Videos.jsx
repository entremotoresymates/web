import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Eye, Clock, Youtube } from 'lucide-react'
import { CHANNEL } from '@/data/channel'

function VideoCard({ video, index }) {
  return (
    <motion.a
      href={video.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="group block rounded-2xl overflow-hidden bg-marron-oscuro/30 border border-white/5
                 hover:border-marron-claro/40 hover:-translate-y-1 transition-all duration-300"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video bg-marron-oscuro/50 overflow-hidden">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        {/* Fallback si la imagen no carga */}
        <div className="absolute inset-0 hidden items-center justify-center bg-marron-oscuro/80">
          <Play size={40} className="text-marron-claro/60" />
        </div>

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center
                        bg-marron-oscuro/0 group-hover:bg-marron-oscuro/40 transition-all duration-300">
          <div className="w-12 h-12 rounded-full bg-marron-claro flex items-center justify-center
                          opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
            <Play size={18} className="text-marron-oscuro ml-0.5" fill="currentColor" />
          </div>
        </div>

        {/* Duration badge */}
        {video.duration && (
          <span className="absolute bottom-2 right-2 bg-[#1A1A1A]/90 text-crema text-xs px-2 py-0.5 rounded font-mono">
            {video.duration}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-crema text-sm font-medium leading-snug mb-3 group-hover:text-marron-claro transition-colors line-clamp-2">
          {video.title}
        </h3>
        <div className="flex items-center gap-4 text-crema/40 text-xs">
          <span className="flex items-center gap-1">
            <Eye size={11} />
            {video.views}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {new Date(video.date).toLocaleDateString('es-AR', { day: 'numeric', month: 'short' })}
          </span>
        </div>
      </div>
    </motion.a>
  )
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl overflow-hidden bg-marron-oscuro/30 border border-white/5 animate-pulse">
      <div className="aspect-video bg-marron-oscuro/60" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-marron-oscuro/60 rounded w-full" />
        <div className="h-3 bg-marron-oscuro/60 rounded w-2/3" />
        <div className="flex gap-4 mt-2">
          <div className="h-2 bg-marron-oscuro/40 rounded w-12" />
          <div className="h-2 bg-marron-oscuro/40 rounded w-16" />
        </div>
      </div>
    </div>
  )
}

export default function Videos() {
  const [videos, setVideos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch('/api/videos')
      .then(res => {
        if (!res.ok) throw new Error('API error')
        return res.json()
      })
      .then(data => {
        setVideos(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  return (
    <section id="videos" className="bg-[#1A1A1A] py-24 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4"
        >
          <div>
            <p className="section-tag">Últimos videos</p>
            <h2 className="section-title text-crema">
              Lo que estuvimos<br />
              <span className="italic text-marron-claro">grabando</span>
            </h2>
          </div>
          <a
            href={CHANNEL.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline flex-shrink-0 self-start md:self-auto"
          >
            <Youtube size={16} />
            Ver todos
          </a>
        </motion.div>

        {/* Road divider */}
        <div className="road-divider mb-12" />

        {/* Grid de videos */}
        {error ? (
          <p className="text-crema/40 text-sm text-center py-12">
            No se pudieron cargar los videos. <a href={CHANNEL.youtube} target="_blank" rel="noopener noreferrer" className="underline hover:text-marron-claro">Visitá el canal</a>.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
              : videos.map((video, i) => <VideoCard key={video.id} video={video} index={i} />)
            }
          </div>
        )}

        {/* CTA final */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href={CHANNEL.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Youtube size={18} />
            Suscribite al canal
          </a>
        </motion.div>

      </div>
    </section>
  )
}
