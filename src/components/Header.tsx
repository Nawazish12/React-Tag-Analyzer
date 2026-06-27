export function Header() {
  return (
    <header className="flex items-center gap-3">
      <div className="flex size-11 items-center justify-center rounded-xl bg-slate-900 font-mono text-sm text-white">
        {'</>'}
      </div>
      <div>
        <h1 className="text-xl font-semibold text-slate-900">
          HTML Tag Analyzer
        </h1>
        <p className="text-sm text-slate-500">
          Fetch, parse, and explore HTML tag usage from any webpage.
        </p>
      </div>
    </header>
  )
}
