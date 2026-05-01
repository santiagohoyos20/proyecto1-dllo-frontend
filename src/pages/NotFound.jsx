import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-[radial-gradient(circle_at_top,rgba(71,120,234,0.17),transparent_30%),linear-gradient(to_bottom,#05070F,#090C18)]">
      <div className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-8 px-4 text-center">
        <div className="rounded-4xl border border-portal-border bg-slate-950/85 p-12 shadow-2xl shadow-black/20">
          <p className="text-sm uppercase tracking-[0.3em] text-portal-accent">404</p>
          <h1 className="mt-6 text-5xl font-semibold text-white">Página no encontrada</h1>
          <p className="mt-4 max-w-xl text-slate-300">La ruta que buscas no existe en esta aplicación. Usa el botón para volver al inicio.</p>
          <Link
            to="/"
            className="mt-8 inline-flex rounded-full bg-portal-accent px-7 py-4 text-sm font-semibold text-portal-dark transition hover:bg-emerald-400"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  )
}
