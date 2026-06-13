import { useState } from 'react'
import { motion } from 'framer-motion'
import { Car, Send, CheckCircle, AlertCircle } from 'lucide-react'

const INITIAL = {
  nombre:     '',
  email:      '',
  telefono:   '',
  auto:       '',
  anio:       '',
  descripcion: '',
  ciudad:     '',
}

// En Fase 2: reemplazar con fetch a /api/prestame-el-auto
async function submitForm(data) {
  // Fase 1: usar Formspree — reemplazar ACTION con tu endpoint real
  const ACTION = 'https://formspree.io/f/TU_FORM_ID'
  const res = await fetch(ACTION, {
    method:  'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body:    JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Error al enviar')
  return res.json()
}

function Field({ label, name, type = 'text', placeholder, value, onChange, required, hint }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-crema/80 text-sm font-medium">
        {label}
        {required && <span className="text-marron-claro ml-1">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-crema
                   placeholder-crema/20 text-sm transition-all
                   focus:outline-none focus:border-marron-claro/60 focus:bg-white/8"
      />
      {hint && <p className="text-crema/30 text-xs">{hint}</p>}
    </div>
  )
}

export default function PrestameElAuto() {
  const [form, setForm]       = useState(INITIAL)
  const [status, setStatus]   = useState('idle') // idle | loading | success | error

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      await submitForm(form)
      setStatus('success')
      setForm(INITIAL)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="prestame-el-auto" className="bg-marron-oscuro py-24 px-4 relative overflow-hidden">

      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-[0.03]"
           style={{
             backgroundImage: `repeating-linear-gradient(
               45deg, #C47A3A 0px, #C47A3A 1px, transparent 1px, transparent 50px
             )`,
           }} />

      <div className="max-w-2xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl
                          bg-marron-claro/20 border border-marron-claro/30 mb-6">
            <Car size={26} className="text-marron-claro" />
          </div>
          <p className="text-marron-claro text-xs font-semibold tracking-[0.2em] uppercase mb-3">
            Prestame tu auto
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-crema mb-4">
            ¿Tu auto en el canal?
          </h2>
          <p className="text-crema/60 leading-relaxed">
            Si tenés un auto que querés que grabemos, contanos. Puede ser un clásico, un deportivo,
            un auto de todos los días con historia o algo que simplemente te parece que vale la pena mostrar.
            Leemos todos los mensajes.
          </p>
        </motion.div>

        {/* Formulario */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
        >
          {status === 'success' ? (
            <div className="text-center py-16 px-8 bg-white/5 rounded-3xl border border-marron-claro/20">
              <CheckCircle size={48} className="text-marron-claro mx-auto mb-4" />
              <h3 className="font-display text-2xl text-crema mb-3">¡Lo recibimos!</h3>
              <p className="text-crema/60">
                Te vamos a contactar en los próximos días. Mientras tanto, seguinos en las redes.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="btn-outline mt-8"
              >
                Enviar otro
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-white/5 border border-white/8 rounded-3xl p-8 md:p-10 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Tu nombre" name="nombre" placeholder="Juan" value={form.nombre} onChange={handleChange} required />
                <Field label="Email" name="email" type="email" placeholder="juan@mail.com" value={form.email} onChange={handleChange} required />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field label="Teléfono / WhatsApp" name="telefono" type="tel" placeholder="+54 9 11 ..." value={form.telefono} onChange={handleChange} />
                <Field label="Ciudad" name="ciudad" placeholder="Buenos Aires" value={form.ciudad} onChange={handleChange} required />
              </div>

              <div className="h-px bg-white/5 my-1" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field
                  label="Auto"
                  name="auto"
                  placeholder="Toyota Supra, Ford Falcon..."
                  value={form.auto}
                  onChange={handleChange}
                  required
                  hint="Marca, modelo y versión si sabés"
                />
                <Field
                  label="Año"
                  name="anio"
                  type="number"
                  placeholder="2003"
                  value={form.anio}
                  onChange={handleChange}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-crema/80 text-sm font-medium">
                  Contanos algo del auto
                  <span className="text-marron-claro ml-1">*</span>
                </label>
                <textarea
                  name="descripcion"
                  value={form.descripcion}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="¿Por qué creés que deberíamos grabarlo? ¿Tiene algo especial? ¿Cuál es su historia?"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-crema
                             placeholder-crema/20 text-sm resize-none transition-all
                             focus:outline-none focus:border-marron-claro/60"
                />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 px-4 py-3 rounded-xl">
                  <AlertCircle size={16} />
                  Algo falló. Intentá de nuevo o escribinos por Instagram.
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="btn-primary justify-center mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'loading' ? (
                  <>
                    <div className="w-4 h-4 border-2 border-marron-oscuro/30 border-t-marron-oscuro rounded-full animate-spin" />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Mando el auto
                  </>
                )}
              </button>

              <p className="text-crema/25 text-xs text-center">
                Tu info no va a ningún lado. Te contactamos nosotros.
              </p>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  )
}
