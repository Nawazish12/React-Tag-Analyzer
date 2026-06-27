import type { EmptyStateProps } from '../lib/types'
import { TableIcon } from './icons'

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 py-20 text-center text-slate-400">
      <TableIcon className="size-8" />
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="max-w-xs text-xs">{description}</p>
    </div>
  )
}
