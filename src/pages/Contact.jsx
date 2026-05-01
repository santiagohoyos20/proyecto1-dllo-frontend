import { useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = 'El nombre debe tener al menos 2 caracteres.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Ingresa un email válido.'
    }
    if (!form.message.trim() || form.message.length < 10) {
      nextErrors.message = 'El mensaje debe tener al menos 10 caracteres.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return
    setSubmitted(true)
    setForm(initialForm)
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] rounded-4xl border border-portal-border bg-slate-950/80 p-8 shadow-2xl shadow-black/20">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-portal-accent">Contacto</p>
          <h1 className="text-4xl font-semibold text-white">¿Tienes preguntas o sugerencias?</h1>
          <p className="max-w-xl text-slate-300">Envíanos un mensaje y te responderemos tan pronto como podamos.</p>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-slate-300">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">Atención</p>
            <p className="mt-3 text-sm leading-7">Este formulario es solo para demostración. Los mensajes no se envían a un servidor real.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-4xl border border-slate-800 bg-slate-950/90 p-8">
          {submitted && (
            <div className="rounded-3xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-100">
              <p className="font-semibold">Mensaje enviado</p>
              <p className="mt-1 text-slate-300">Gracias por contactarnos. Pronto revisaremos tu mensaje.</p>
            </div>
          )}

          <label className="block">
            <span className="text-sm font-semibold text-slate-200">Nombre</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Tu nombre"
              className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 text-white outline-none transition focus:border-portal-accent"
            />
            {errors.name && <p className="mt-2 text-sm text-rose-400">{errors.name}</p>}
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-200">Email</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="correo@ejemplo.com"
              className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 text-white outline-none transition focus:border-portal-accent"
            />
            {errors.email && <p className="mt-2 text-sm text-rose-400">{errors.email}</p>}
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-200">Mensaje</span>
            <textarea
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              placeholder="Escribe tu mensaje aquí..."
              className="mt-3 w-full rounded-3xl border border-slate-800 bg-slate-900/90 px-4 py-4 text-white outline-none transition focus:border-portal-accent"
            />
            {errors.message && <p className="mt-2 text-sm text-rose-400">{errors.message}</p>}
          </label>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-portal-accent px-6 py-4 text-sm font-semibold text-portal-dark transition hover:bg-emerald-400"
          >
            Enviar mensaje
          </button>
        </form>
      </section>
    </main>
  )
}
