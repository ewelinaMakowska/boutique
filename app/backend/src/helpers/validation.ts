export const isNumberish = (value: any): boolean => {
  if (Number.isInteger(value)) return true
  if (typeof value === 'string') {
    const parsed = Number(value)
    return Number.isInteger(parsed)
  }
  return false
}