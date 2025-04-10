interface MoneyDisplayProps {
  amount: string | number
  currency?: string
}

const MoneyDisplay = ({ amount, currency = 'zł' }: MoneyDisplayProps) => {
  const formattedAmount = new Intl.NumberFormat('pl-PL', {
    style: 'decimal',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number(amount))

  return (
    <span>
      {formattedAmount} {currency}
    </span>
  )
}

export default MoneyDisplay
