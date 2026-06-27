export interface TagStat {
  tag: string
  count: number
  percentage: number
}

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error'

export interface IconProps {
  className?: string
}

export interface UrlBarProps {
  url: string
  onUrlChange: (url: string) => void
  onAnalyze: () => void
  isLoading: boolean
}

export interface StatsGridProps {
  totalElements: number
  uniqueTags: number
  mostFrequent: string | null
  renderedRows: number
}

export interface StatCardProps {
  label: string
  value: string
}

export interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export interface StatusBadgeProps {
  label: string
}

export interface EmptyStateProps {
  title: string
  description: string
}

export interface TagTableProps {
  items: TagStat[]
  onRenderedCountChange?: (count: number) => void
}

export interface ResultsPanelProps {
  status: FetchStatus
  search: string
  onSearchChange: (value: string) => void
  filteredStats: TagStat[]
  onRenderedCountChange: (count: number) => void
}
