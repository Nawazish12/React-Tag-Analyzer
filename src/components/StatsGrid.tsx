import type { StatCardProps, StatsGridProps } from '../lib/types'

function StatCard({ label, value }: StatCardProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-medium tracking-wide text-slate-400 uppercase">
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  )
}

export function StatsGrid({
  totalElements,
  uniqueTags,
  mostFrequent,
  renderedRows,
}: StatsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <StatCard label="Total Elements" value={totalElements.toLocaleString()} />
      <StatCard label="Unique Tags" value={uniqueTags.toLocaleString()} />
      <StatCard
        label="Most Frequent"
        value={mostFrequent ? `<${mostFrequent}>` : '—'}
      />
      <StatCard label="Rendered Rows" value={renderedRows.toLocaleString()} />
    </div>
  )
}
