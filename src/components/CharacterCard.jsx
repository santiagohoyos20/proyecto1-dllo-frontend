import { Link } from 'react-router-dom'

export default function CharacterCard({ character, onToggleFavorite, isFavorite }) {
  return (
    <article className="group rounded-3xl border border-portal-border bg-slate-950/70 shadow-2xl shadow-black/20 overflow-hidden transition-transform duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden bg-slate-950">
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <button
          type="button"
          onClick={() => onToggleFavorite(character)}
          className="absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/80 text-white ring-1 ring-white/10 transition hover:bg-portal-accent hover:text-portal-dark"
          aria-label={isFavorite ? 'Eliminar de favoritos' : 'Agregar a favoritos'}
        >
          {isFavorite ? '★' : '☆'}
        </button>
      </div>

      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold text-white">{character.name}</h2>
            <p className="mt-2 text-sm text-slate-400">{character.species}</p>
          </div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${character.status === 'Alive' ? 'bg-emerald-500/15 text-emerald-300' : character.status === 'Dead' ? 'bg-rose-500/15 text-rose-300' : 'bg-slate-500/15 text-slate-300'}`}>
            {character.status}
          </span>
        </div>

        <dl className="mt-5 grid gap-2 text-sm text-slate-400">
          <div>
            <dt className="font-semibold text-slate-200">Estado</dt>
            <dd>{character.status}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-200">Especie</dt>
            <dd>{character.species}</dd>
          </div>
          <div>
            <dt className="font-semibold text-slate-200">Género</dt>
            <dd>{character.gender}</dd>
          </div>
        </dl>

        <Link
          to={`/detalle/${character.id}`}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-portal-accent px-4 py-3 text-sm font-semibold text-portal-dark transition hover:bg-emerald-400"
        >
          Ver detalles
        </Link>
      </div>
    </article>
  )
}
