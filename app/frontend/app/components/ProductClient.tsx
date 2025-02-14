"use client"

import { useEffect, useState } from "react"

interface ProductClientProps {
  id: string
}

const ProductClient = ({ id }: ProductClientProps) => {
  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)


  useEffect(() => {
    const fetchStock = async () => {
      console.log('fetch stock')

      setIsStockLoading(true)
      setStockLoadingError(null)

      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_2}/api/products/${id}/stock`)  
        if (res.ok) {
          setStock(await res.json())
        }  
      } catch (error) {
        console.log('Błąd pobierania stanu produktu (client component)', error)
        setStockLoadingError((error as Error).message || "Błąd pobierania informacji o stanie produktu")
      } 
      setIsStockLoading(false)
    }

    fetchStock()
  }, [id])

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

export default ProductClient
