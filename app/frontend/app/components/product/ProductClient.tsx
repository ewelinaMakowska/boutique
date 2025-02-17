"use client"

import { useEffect, useState } from "react"
import ProductStock from "./ProductStock"
import { ToggleButton } from "@mui/material"
import { ToggleButtonGroup } from "@mui/material"

interface ProductClientProps {
  id: string,
  sizes: string,
  default_size: string,
  default_color: string
}

const ProductClient = ({ id, sizes, default_size, default_color }: ProductClientProps) => {
  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)
  const [size, setSize] = useState<string | null>(null)

  const handleSizeChoice = (event: object) => {
    console.log('handle size choice')
    console.log('type of event', typeof event)
    const selectedSize = event.target.value
    setSize(selectedSize)
    console.log(`Wybrano rozmiar: ${selectedSize}`)
  }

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
       <p>Wybierz rozmiar:</p><br/>
       Domyślny: {default_size}<br/>

      <ToggleButtonGroup
        value={size}
        exclusive
        onChange={handleSizeChoice}
        aria-label="text alignment"
      >
        <ToggleButton value="s" aria-label="s">
          S
        </ToggleButton>
        <ToggleButton value="m" aria-label="m">
          M
        </ToggleButton>
        <ToggleButton value="l" aria-label="l">
          L
        </ToggleButton>
      </ToggleButtonGroup>

      <p>Wybierz kolor: kolor </p>

      <ProductStock 
        stock={stock}
        isStockLoading={isStockLoading}
        stockLoadingError={stockLoadingError} />
    </div>
  )
}

export default ProductClient
