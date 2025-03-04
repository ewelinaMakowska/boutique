"use client"

interface ProductStockProps {
  stock: number,
  isStockLoading: boolean,
  stockLoadingError: string
}

const ProductStock = ({stock, isStockLoading, stockLoadingError} :ProductStockProps) => {
  return (
    <div>
      <h3>Dostępność:</h3>
      {isStockLoading ? (
        <p className="text-gray-500">Ładowanie stanu produktu...</p>
      ) : stockLoadingError ? (
        <p className="text-gray-500">
          Nie udało się sprawdzić dostępności produktu. Spróbuj odświeżyć stronę.
        </p>
      ) : stock > 0 ? (
        <p className="text-green-500">Dostępność: {stock} szt.</p>
      ) : stock === 0 ? (
        <p className="text-gray-500">Produkt niedostępny</p>
      ) : (
        <p className="text-gray-500">Brak danych o dostępności.</p>
      )}
    </div>
  )
}

export default ProductStock
