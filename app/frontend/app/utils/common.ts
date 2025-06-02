export const areObjectsDifferent = (
  prev: Record<string, any>,
  next: Record<string, any>
): boolean => {
  if (prev === next) return false

  if (typeof prev !== 'object' || typeof next !== 'object' || prev === null || next === null)
    return true

  if (Array.isArray(prev) && Array.isArray(next)) {
    if (prev.length !== next.length) return true

    const sortedPrev = [...prev].sort()
    const sortedNext = [...next].sort()

    for (let i = 0; i < sortedPrev.length; i++) {
      if (areObjectsDifferent(sortedPrev[i], sortedNext[i])) return true
    }

    return false
  }

  if (Array.isArray(prev) !== Array.isArray(next)) return true

  const keysA = Object.keys(prev)
  const keysB = Object.keys(next)
  if (keysA.length !== keysB.length) return true

  return keysA.some((key) => !keysB.includes(key) || areObjectsDifferent(prev[key], next[key]))
}

export function parseInteger(value: unknown): number | false {
  if (Number.isInteger(value)) {
    return value as number
  }

  if (typeof value === 'string') {
    const parsed = Number(value)
    if (Number.isInteger(parsed)) {
      return parsed
    }
  }

  return false
}

export function withCapitalLetter(value: string): string {
  return `${value[0].toUpperCase()}${value.slice(1)}`
}
