export default function Spinner({ label = 'Cargando datos...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-portal-border bg-slate-950/80 px-8 py-10 text-center">
      <div className="h-16 w-16 animate-spin rounded-full border-4 border-t-portal-accent border-slate-700" />
      <p className="text-sm text-slate-300">{label}</p>
    </div>
  )
}
