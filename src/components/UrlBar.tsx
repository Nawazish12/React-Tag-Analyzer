import type { UrlBarProps } from '../lib/types'
import { ChartIcon, GlobeIcon } from './icons'

export function UrlBar({ url, onUrlChange, onAnalyze, isLoading }: UrlBarProps) {
  return (
    <div className="flex gap-3">
      <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100">
        <GlobeIcon className="size-5 shrink-0 text-slate-400" />
        <input
          type="text"
          value={url}
          onChange={(e) => onUrlChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onAnalyze()}
          placeholder={url}
          className="w-full font-mono text-sm text-slate-700 outline-none placeholder:text-slate-400"
        />
      </div>
      <button
        type="button"
        onClick={onAnalyze}
        disabled={isLoading}
        className="flex items-center gap-2 cursor-pointer rounded-xl bg-slate-900 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <ChartIcon className="size-4" />
        {isLoading ? 'Analyzing…' : 'Analyze'}
      </button>
    </div>
  )
}
