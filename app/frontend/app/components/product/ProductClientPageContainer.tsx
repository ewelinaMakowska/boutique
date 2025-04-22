'use client'

import { useEffect, useState } from 'react'
import ProductStock from './ProductStock'
import { ToggleButton } from '@mui/material'
import { ToggleButtonGroup } from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'

interface ProductClientPageContainerProps {
  productPattern: any
}

const ProductClientPageContainer = ({ productPattern }: ProductClientPageContainerProps) => {
  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)

  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedSizeFromURL = searchParams.get('size')

  const handleSizeChoice = (event: React.MouseEvent<HTMLInputElement>) => {
    console.log('handle size choice')
    const selectedSize = (event.target as HTMLInputElement).value
    router.push(`?size=${selectedSize}`, { scroll: false })
  }

  useEffect(() => {
    if (!selectedSizeFromURL) return

    const fetchStock = async () => {
      console.log('fetch stock')

      setIsStockLoading(true)
      setStockLoadingError(null)

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL_2}/api/products/stock/${productPatternId}/${selectedSizeFromURL}`
        )
        if (res.ok) {
          setStock(await res.json())
        }
      } catch (error) {
        console.log('Błąd pobierania stanu produktu (client component)', error)
        setStockLoadingError(
          (error as Error).message || 'Błąd pobierania informacji o stanie produktu'
        )
      }
      setIsStockLoading(false)
    }

    fetchStock()
  }, [selectedSizeFromURL])

  return (
    <div>
      <div>
          <h1>{productPattern.name}</h1>
          <img src={productPattern.image} alt={productPattern.name} width="300" />
          <p>
            Materiał:
            {productPattern.material}
          </p>
          <p>{productPattern.description}</p>
          <p>Cena:{productPattern.price} zł</p>
          <br />
        </div>

      <p>Wybierz rozmiar:</p>
      <ToggleButtonGroup
        value={selectedSizeFromURL}
        exclusive
        onClick={handleSizeChoice}
        aria-label="text alignment"
      >
        {JSON.parse(productPattern.sizes).map((sizeOpt) => (
          <ToggleButton key={sizeOpt} value={sizeOpt} aria-label={sizeOpt}>
            {sizeOpt.toUpperCase()}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <p>
        Wybierz kolor:
        {productPattern.defaultColor}
      </p>

      <ProductStock
        stock={stock}
        isStockLoading={isStockLoading}
        stockLoadingError={stockLoadingError}
      />
    </div>
  )
}

export default ProductClientPageContainer
