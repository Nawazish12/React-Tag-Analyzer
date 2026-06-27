import { useEffect, useMemo, useRef, useState } from 'react'

export interface VirtualRow<T> {
  index: number
  item: T
  offsetY: number
}

export interface UseVirtualizerOptions<T> {
  items: T[]
  rowHeight: number
  overscan?: number
}

export interface UseVirtualizerResult<T> {
  containerRef: React.RefObject<HTMLDivElement | null>
  totalHeight: number
  virtualRows: VirtualRow<T>[]
}


export function useVirtualizer<T>({
  items,
  rowHeight,
  overscan = 5,
}: UseVirtualizerOptions<T>): UseVirtualizerResult<T> {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scrollTop, setScrollTop] = useState(0)
  const [viewportHeight, setViewportHeight] = useState(0)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const handleScroll = () => setScrollTop(el.scrollTop)
    const resizeObserver = new ResizeObserver((entries) => {
      setViewportHeight(entries[0].contentRect.height)
    })

    el.addEventListener('scroll', handleScroll, { passive: true })
    resizeObserver.observe(el)
    setViewportHeight(el.clientHeight)

    return () => {
      el.removeEventListener('scroll', handleScroll)
      resizeObserver.disconnect()
    }
  }, [])

  
  useEffect(() => {
    if (containerRef.current) containerRef.current.scrollTop = 0
    setScrollTop(0)
  }, [items])

  const totalHeight = items.length * rowHeight

  const { startIndex, endIndex } = useMemo(() => {
    const visibleCount = Math.ceil(viewportHeight / rowHeight) + overscan * 2
    const start = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan)
    const end = Math.min(items.length, start + visibleCount)
    return { startIndex: start, endIndex: end }
  }, [scrollTop, viewportHeight, rowHeight, overscan, items.length])

  const virtualRows = useMemo(() => {
    const rows: VirtualRow<T>[] = []
    for (let index = startIndex; index < endIndex; index++) {
      rows.push({ index, item: items[index], offsetY: index * rowHeight })
    }
    return rows
  }, [items, startIndex, endIndex, rowHeight])

  return { containerRef, totalHeight, virtualRows }
}
