import { Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import CharacterCard from '../components/CharacterCard.jsx'

export default function Favorites() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites()

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      <section className="rounded-4xl border border-portal-border bg-slate-950/80 p-8 shadow-2xl shadow-black/20">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-portal-accent">Favoritos</p>
            <h1 className="mt-3 text-4xl font-semibold text-white">Mis Favoritos</h1>
            <p className="max-w-2xl text-slate-300">Guarda tus personajes preferidos para verlos cuando quieras.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-slate-300">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Guardados</p>
            <p className="mt-1 text-xl font-semibold text-white">{favorites.length}</p>
          </div>
        </div>

        {favorites.length === 0 ? (
          <div className="mt-10 rounded-4xl border border-dashed border-slate-700 bg-slate-900/80 p-10 text-center text-slate-300">
            <p className="text-xl font-semibold text-white">No tienes favoritos guardados</p>
            <p className="mt-3">Explora y agrega algunos personajes para verlos aquí.</p>
            <Link
              to="/explorar"
              className="mt-8 inline-flex rounded-full bg-portal-accent px-8 py-4 text-sm font-semibold text-portal-dark transition hover:bg-emerald-400"
            >
              Explorar y agregar
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {favorites.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                isFavorite={isFavorite(character.id)}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  )
}
