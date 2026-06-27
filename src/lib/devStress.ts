import type { TagStat } from './types'

export function generateSyntheticTagStats(rowCount: number): TagStat[] {
  const total = rowCount * 7

  return Array.from({ length: rowCount }, (_, i) => {
    const count = rowCount - i
    return {
      tag: `synthetic-tag-${i}`,
      count,
      percentage: (count / total) * 100,
    }
  })
}
