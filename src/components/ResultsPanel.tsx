import type { ResultsPanelProps } from '../lib/types'
import { EmptyState } from './EmptyState'
import { LoadingState } from './LoadingState'
import { SearchBar } from './SearchBar'
import { StatusBadge } from './StatusBadge'
import { TagTable } from './TagTable'

export function ResultsPanel({
  status,
  search,
  onSearchChange,
  filteredStats,
  onRenderedCountChange,
}: ResultsPanelProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-900">
          Tag Analysis Results
        </h2>
        {status === 'success' && <StatusBadge label="Virtualization Active" />}
      </div>

      {status === 'success' && (
        <SearchBar value={search} onChange={onSearchChange} />
      )}

      {status === 'loading' && <LoadingState />}

      {status === 'idle' && (
        <EmptyState
          title="No data yet"
          description="Enter a URL and click Analyze to see the tag breakdown."
        />
      )}

      {status === 'error' && (
        <EmptyState
          title="Couldn't load that page"
          description="Check the URL and try again."
        />
      )}

      {status === 'success' && (
        <TagTable items={filteredStats} onRenderedCountChange={onRenderedCountChange} />
      )}
    </section>
  )
}
