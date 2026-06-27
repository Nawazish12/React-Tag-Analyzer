import { useCallback, useMemo, useState } from 'react'
import { Header } from '../components/Header'
import { UrlBar } from '../components/UrlBar'
import { StatsGrid } from '../components/StatsGrid'
import { ResultsPanel } from '../components/ResultsPanel'
import { fetchHtml } from '../lib/fetcher'
import { parseHtmlTags } from '../lib/parser'
import { generateSyntheticTagStats } from '../lib/devStress'
import type { FetchStatus, TagStat } from '../lib/types'

const DEFAULT_URL =
  'https://en.wikipedia.org/api/rest_v1/page/html/COVID-19_pandemic'

export function LandingPage() {
  const [url, setUrl] = useState(DEFAULT_URL)
  const [status, setStatus] = useState<FetchStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [tagStats, setTagStats] = useState<TagStat[]>([])
  const [search, setSearch] = useState('')
  const [renderedRows, setRenderedRows] = useState(0)

  const handleAnalyze = useCallback(async () => {
    if (!url.trim()) return
    setStatus('loading')
    setError(null)
    try {
      const html = await fetchHtml(url)
      setTagStats(parseHtmlTags(html))
      setStatus('success')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong')
      setStatus('error')
    }
  }, [url])

  const handleStressTest = useCallback(() => {
    setSearch('')
    setError(null)
    setTagStats(generateSyntheticTagStats(12000))
    setStatus('success')
  }, [])

  const filteredStats = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return tagStats
    return tagStats.filter((stat) => stat.tag.includes(query))
  }, [tagStats, search])

  const totalElements = useMemo(
    () => tagStats.reduce((sum, stat) => sum + stat.count, 0),
    [tagStats],
  )

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-7">
        <Header />

        <UrlBar
          url={url}
          onUrlChange={setUrl}
          onAnalyze={handleAnalyze}
          isLoading={status === 'loading'}
        />

        {import.meta.env.DEV && (
          <button
            type="button"
            onClick={handleStressTest}
            className="self-start cursor-pointer text-xs font-medium text-indigo-600 underline-offset-2 hover:underline"
          >
            Dev: load 12,000 synthetic rows (virtualization stress test)
          </button>
        )}

        {status === 'error' && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        {status === 'success' && (
          <p className="text-sm text-slate-500">
            Loaded — {totalElements.toLocaleString()} elements parsed.
          </p>
        )}

        {status === 'success' && (
          <StatsGrid
            totalElements={totalElements}
            uniqueTags={tagStats.length}
            mostFrequent={tagStats[0]?.tag ?? null}
            renderedRows={renderedRows}
          />
        )}

        <ResultsPanel
          status={status}
          search={search}
          onSearchChange={setSearch}
          filteredStats={filteredStats}
          onRenderedCountChange={setRenderedRows}
        />
      </div>
    </div>
  )
}
