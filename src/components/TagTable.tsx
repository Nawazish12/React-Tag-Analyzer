import { useEffect } from 'react'
import { useVirtualizer } from '../hooks/useVirtualizer'
import type { TagTableProps } from '../lib/types'
import { EmptyState } from './EmptyState'

const ROW_HEIGHT = 52
const VIEWPORT_HEIGHT = 560

export function TagTable({ items, onRenderedCountChange }: TagTableProps) {
  const { containerRef, totalHeight, virtualRows } = useVirtualizer({
    items,
    rowHeight: ROW_HEIGHT,
    overscan: 6,
  })

  useEffect(() => {
    onRenderedCountChange?.(virtualRows.length)
  }, [virtualRows.length, onRenderedCountChange])

  return (
    <div>
      <div className="grid grid-cols-[1fr_auto_auto] gap-4 border-b border-slate-200 px-4 py-2 text-xs font-medium tracking-wide text-slate-400 uppercase">
        <span>Tag Name</span>
        <span className="w-20 text-right">Count</span>
        <span className="w-24 text-right">Percentage</span>
      </div>

      {items.length === 0 ? (
        <EmptyState
          title="No tags match your search"
          description="Try a different tag name."
        />
      ) : (
        <div
          ref={containerRef}
          style={{ height: VIEWPORT_HEIGHT }}
          className="relative overflow-y-auto"
        >
          <div style={{ height: totalHeight, position: 'relative' }}>
            {virtualRows.map(({ index, item, offsetY }) => (
              <div
                key={item.tag}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: ROW_HEIGHT,
                  transform: `translateY(${offsetY}px)`,
                }}
                className={`grid grid-cols-[1fr_auto_auto] items-center gap-4 px-4 ${
                  index % 2 === 0 ? 'bg-white' : 'bg-slate-50/60'
                }`}
              >
                <span className="font-mono text-sm font-semibold text-slate-700">
                  {`<${item.tag}>`}
                </span>
                <span className="w-20 text-right text-sm text-slate-600">
                  {item.count.toLocaleString()}
                </span>
                <span className="w-24 text-right text-sm text-slate-500">
                  {item.percentage.toFixed(1)}%
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
