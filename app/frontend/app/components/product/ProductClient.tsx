"use client"

import { useEffect, useState } from "react"
import ProductStock from "./ProductStock"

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
      <ProductStock 
        stock={stock}
        isStockLoading={isStockLoading}
        stockLoadingError={stockLoadingError} />
    </div>
  )
}

export default ProductClient
