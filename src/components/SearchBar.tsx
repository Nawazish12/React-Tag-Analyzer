import type { SearchBarProps } from '../lib/types'
import { SearchIcon } from './icons'

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3">
      <SearchIcon className="size-4 shrink-0 text-slate-400" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search tags…"
        className="w-full text-sm text-slate-700 outline-none placeholder:text-slate-400"
      />
    </div>
  )
}
