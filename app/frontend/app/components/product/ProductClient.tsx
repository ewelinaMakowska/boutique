"use client"

import { useEffect, useState } from "react"
import ProductStock from "./ProductStock"
import { ToggleButton } from "@mui/material"
import { ToggleButtonGroup } from "@mui/material"

interface ProductClientProps {
  product_pattern_id: string,
  sizes: string,
  default_color: string
}

const ProductClient = ({ product_pattern_id, sizes, default_color }: ProductClientProps) => {
  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)
  const [size, setSize] = useState<string | null>(null)

  const handleSizeChoice = (event: React.MouseEvent<HTMLInputElement>) => {
    console.log('handle size choice')
    const selectedSize = event.target.value
    setSize(selectedSize)
  }

  useEffect(() => {
    if (!size) return

    const fetchStock = async () => {
      console.log('fetch stock')

      setIsStockLoading(true)
      setStockLoadingError(null)

      try {
       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_2}/api/products/stock/${product_pattern_id}/${size}`)  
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
  }, [size])

  return (
    <div>
       <p>Wybierz rozmiar:</p>
      <ToggleButtonGroup
        value={size}
        exclusive
        onClick={handleSizeChoice}
        aria-label="text alignment"
      >
          {
            JSON.parse(sizes).map(sizeOpt => (
              <ToggleButton 
                key={sizeOpt}
                value={sizeOpt} 
                aria-label={sizeOpt}
              >
                {sizeOpt.toUpperCase()}
            </ToggleButton>
            ))
          }
      </ToggleButtonGroup>

      <p>Wybierz kolor: {default_color} </p>

      <ProductStock 
        stock={stock}
        isStockLoading={isStockLoading}
        stockLoadingError={stockLoadingError} 
      />
    </div>
  )
}

export default ProductClient
