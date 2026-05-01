import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import Spinner from '../components/Spinner.jsx'

export default function Detail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { toggleFavorite, isFavorite } = useFavorites()

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Personaje no encontrado')
        }
        return response.json()
      })
      .then((data) => {
        if (active) setCharacter(data)
      })
      .catch((err) => {
        if (active) setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-10">
        <Spinner label="Cargando personaje..." />
      </main>
    )
  }

  if (error || !character) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-10">
        <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-10 text-center text-red-200">
          <p className="text-lg font-semibold">{error || 'No se pudo cargar el personaje'}</p>
          <button
            type="button"
            onClick={() => navigate('/explorar')}
            className="mt-6 inline-flex rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-400"
          >
            Volver a explorar
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <section className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] rounded-4xl border border-portal-border bg-slate-950/80 p-8 shadow-2xl shadow-black/20">
        <div className="overflow-hidden rounded-4xl border border-slate-800 bg-slate-900/70">
          <img src={character.image} alt={character.name} className="h-full w-full object-cover" />
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-portal-accent">Detalle</p>
            <h1 className="text-4xl font-semibold text-white">{character.name}</h1>
            <p className="max-w-xl text-slate-300">Explora la ficha completa del personaje y guarda sus datos en tus favoritos.</p>
          </div>

          <div className="grid gap-4 rounded-3xl border border-slate-800 bg-slate-950/90 p-6">
            <div className="grid gap-2 sm:grid-cols-2">
              <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Estado</span>
              <strong className="text-white">{character.status}</strong>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Especie</span>
              <strong className="text-white">{character.species}</strong>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Género</span>
              <strong className="text-white">{character.gender}</strong>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Origen</span>
              <strong className="text-white">{character.origin?.name}</strong>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <span className="text-sm uppercase tracking-[0.2em] text-slate-400">Ubicación</span>
              <strong className="text-white">{character.location?.name}</strong>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => toggleFavorite(character)}
              className="inline-flex items-center justify-center rounded-full bg-portal-accent px-6 py-4 text-sm font-semibold text-portal-dark transition hover:bg-emerald-400"
            >
              {isFavorite(character.id) ? 'Eliminar de favoritos' : 'Agregar a favoritos'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/explorar')}
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-white hover:text-white"
            >
              Volver a explorar
            </button>
          </div>
        </div>
      </section>
    </main>
  )
}
