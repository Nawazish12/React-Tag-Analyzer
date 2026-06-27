import { SpinnerIcon } from './icons'

export function LoadingState() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-slate-400">
      <SpinnerIcon className="size-6 animate-spin text-slate-400" />
      <p className="text-sm">Fetching and parsing the document…</p>
    </div>
  )
}
