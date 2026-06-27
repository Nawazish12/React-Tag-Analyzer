import type { TagStat } from './types'

export function parseHtmlTags(html: string): TagStat[] {
  const doc = new DOMParser().parseFromString(html, 'text/html')
  const elements = doc.body.querySelectorAll('*')

  const counts = new Map<string, number>()
  elements.forEach((el) => {
    const tag = el.tagName.toLowerCase()
    counts.set(tag, (counts.get(tag) ?? 0) + 1)
  })

  const total = elements.length

  return Array.from(counts.entries())
    .map(([tag, count]) => ({
      tag,
      count,
      percentage: total === 0 ? 0 : (count / total) * 100,
    }))
    .sort((a, b) => b.count - a.count)
}
