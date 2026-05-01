import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="min-h-[calc(100vh-80px)] bg-[radial-gradient(circle_at_top,rgba(71,120,234,0.25),transparent_35%),radial-gradient(circle_at_20%_40%,rgba(59,130,246,0.12),transparent_25%),linear-gradient(to_bottom,#05070F,#090C18_40%,#0D1321)]">
      <section className="max-w-6xl mx-auto px-4 py-24 sm:py-32">
        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-portal-border bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-glow">
              Explorador Rick & Morty
            </div>
            <div className="space-y-6">
              <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-6xl">
                Descubre el <span className="text-portal-accent">Universo</span>
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Explora datos fascinantes de la API favorita. Busca personajes, filtra por estado y guarda tus favoritos en tiempo real.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/explorar"
                className="inline-flex items-center justify-center rounded-full bg-portal-accent px-7 py-4 text-sm font-semibold text-portal-dark shadow-portal transition hover:bg-emerald-400"
              >
                Explorar ahora
              </Link>
              <Link
                to="/favoritos"
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-7 py-4 text-sm font-semibold text-slate-200 transition hover:border-white hover:text-white"
              >
                Ver favoritos
              </Link>
            </div>
          </div>

          <div className="rounded-[2rem] border border-portal-border bg-slate-950/50 p-6 shadow-2xl shadow-black/30 backdrop-blur-xl">
            <div className="flex items-center justify-between text-slate-300">
              <span className="text-sm uppercase tracking-[0.3em]">Explorar</span>
              <span className="rounded-full border border-slate-700 px-3 py-1 text-xs uppercase tracking-wide text-slate-400">
                Rick & Morty
              </span>
            </div>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Usuarios</p>
                <p className="mt-4 text-4xl font-semibold text-white">50K+</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Especies</p>
                <p className="mt-4 text-4xl font-semibold text-white">10+</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Estados</p>
                <p className="mt-4 text-4xl font-semibold text-white">3</p>
              </div>
              <div className="rounded-3xl bg-slate-900/80 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Favoritos</p>
                <p className="mt-4 text-4xl font-semibold text-white">Guardar ahora</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
