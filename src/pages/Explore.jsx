import { useEffect, useMemo, useState } from 'react'
import { useFavorites } from '../context/FavoritesContext'
import CharacterCard from '../components/CharacterCard.jsx'
import Spinner from '../components/Spinner.jsx'

const statusOptions = [
  { label: 'Todos los estados', value: '' },
  { label: 'Vivo', value: 'alive' },
  { label: 'Muerto', value: 'dead' },
  { label: 'Desconocido', value: 'unknown' },
]

export default function Explore() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  const queryString = useMemo(() => {
    const params = new URLSearchParams()
    if (search.trim()) params.set('name', search.trim())
    if (status) params.set('status', status)
    return params.toString()
  }, [search, status])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    setError(null)

    fetch(`https://rickandmortyapi.com/api/character?${queryString}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se encontraron resultados')
        }
        return response.json()
      })
      .then((data) => {
        if (mounted) {
          setCharacters(data.results || [])
        }
      })
      .catch((err) => {
        if (mounted) {
          setCharacters([])
          setError(err.message || 'Hubo un error al cargar los personajes')
        }
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })

    return () => {
      mounted = false
    }
  }, [queryString])

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <section className="rounded-4xl border border-portal-border bg-slate-950/80 p-8 shadow-2xl shadow-black/20">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-portal-accent">Explorar Personajes</p>
            <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Datos obtenidos en tiempo real desde la API</h1>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-slate-300">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Mostrando</p>
            <p className="mt-1 text-xl font-semibold text-white">{loading ? 'Cargando...' : `${characters.length} resultados`}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-[1.6fr_0.9fr]">
          <label className="flex flex-col gap-2 text-slate-300">
            <span className="font-semibold">Buscar personaje</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Busca por nombre"
              className="rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-4 text-white outline-none transition focus:border-portal-accent"
            />
          </label>

          <label className="flex flex-col gap-2 text-slate-300">
            <span className="font-semibold">Filtrar por estado</span>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="rounded-3xl border border-slate-800 bg-slate-950/90 px-4 py-4 text-white outline-none transition focus:border-portal-accent"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-10">
          {loading ? (
            <Spinner />
          ) : error ? (
            <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center text-red-200">
              <p className="text-lg font-semibold">No se pudo cargar la información.</p>
              <p className="mt-2 text-sm text-slate-300">Verifica tu conexión e intenta de nuevo.</p>
              <button
                type="button"
                onClick={() => setSearch((current) => `${current}`)}
                className="mt-6 inline-flex rounded-full bg-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-400"
              >
                Intentar de nuevo
              </button>
            </div>
          ) : characters.length === 0 ? (
            <div className="rounded-3xl border border-slate-800 bg-slate-950/80 p-10 text-center text-slate-300">
              <p className="text-lg font-semibold text-white">No hay personajes que coincidan.</p>
              <p className="mt-2 text-sm">Prueba con otro nombre o ajusta el filtro.</p>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {characters.map((character) => (
                <CharacterCard
                  key={character.id}
                  character={character}
                  isFavorite={isFavorite(character.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
