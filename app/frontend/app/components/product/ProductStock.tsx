'use client'

interface ProductStockProps {
  stock: number
  isStockLoading: boolean
  stockLoadingError: string
}

const setStockMessage = (stock: number, isStockLoading: boolean, stockLoadingError: string) : string => {
  if (isStockLoading) {
    return 'Ładowanie stanu produktu...'
  } else if (!isStockLoading && stockLoadingError) {
    return 'Nie udało się sprawdzić dostępności produktu. Spróbuj odświeżyć stronę.'
  } else if (!isStockLoading && !stockLoadingError && !stock) {
    return 'Produkt niedostępny'
  } else if (!isStockLoading && !stockLoadingError && stock) {
    return `Dostępność: ${stock} szt.`
  } else {
    return 'Brak danych o dostępności.'
  }
}

const ProductStock = ({ stock, isStockLoading, stockLoadingError }: ProductStockProps) => {
  const message = setStockMessage(stock, isStockLoading, stockLoadingError)

  return (
    <div style={{ marginTop: '10px' }}>
      <h3>Dostępność:</h3>
      <p 
        className="text-gray-500"
        style={{ marginTop: '0px' }}
      >
        { message }
      </p>
    </div>
  )
}

export default ProductStock
