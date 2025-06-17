export default class Money {
  private amountInCents: number

  constructor(amountInPln: number | string) {
    const num =
      typeof amountInPln === 'string' ? parseFloat(amountInPln) : amountInPln
    this.amountInCents = Math.round(num * 100)
  }

  static fromCents(cents: number): Money {
    return new Money(cents / 100)
  }

  add(other: Money): Money {
    return Money.fromCents(this.amountInCents + other.amountInCents)
  }

  multiply(factor: number): Money {
    return Money.fromCents(Math.round(this.amountInCents * factor))
  }

  toCents(): number {
    return this.amountInCents
  }

  toFloat(): number {
    return this.amountInCents / 100
  }

  toFixed(decimals = 2): string {
    return this.toFloat().toFixed(decimals)
  }

  toString(locale = 'pl-PL', currency = 'PLN'): string {
    return new Intl.NumberFormat(locale, {
      style: 'currency',
      currency,
      minimumFractionDigits: 2,
    }).format(this.toFloat())
  }
}
