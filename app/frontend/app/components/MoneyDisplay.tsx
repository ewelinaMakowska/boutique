type MoneyDisplayProps = {
  amount: string | number,
  currency?: string,
}

const MoneyDisplay = ({amount, currency = "zł"}: MoneyDisplayProps) => {
  return (
    <span>{amount} {currency}</span>
  )
}

export default MoneyDisplay
