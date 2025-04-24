'use client'

import { useEffect, useState } from 'react'
import ProductView from './ProductView'
import { useRouter, useSearchParams } from 'next/navigation'
import { ProductPattern } from '../../models/ProductPattern'
import { usePathname } from 'next/navigation'
import { SelectChangeEvent } from '@mui/material'

interface ProductClientPageContainerProps {
  productPattern: ProductPattern | null
}

const ProductClientPageContainer = ({ productPattern }: ProductClientPageContainerProps) => {
  console.log('productPattern is', productPattern)

  const router = useRouter()
  const searchParams = useSearchParams()

  const selectedSizeFromURL = searchParams.get('size')
  const selectedColorFromURL = searchParams.get('color')

  const productBaseAttrs = {
    size: selectedSizeFromURL,
    color: selectedColorFromURL
  }

  const sizeOpts = JSON.parse(productPattern.sizes)

  const handleSizeChoice = (event: SelectChangeEvent<unknown>) : void => {
    const selectedSize = event.target.value
    router.push(`?size=${selectedSize}`, { scroll: false })
  }

/*   {JSON.parse(productPattern.sizes).map((sizeOpt) => (
    <ToggleButton key={sizeOpt} value={sizeOpt} aria-label={sizeOpt}>
      {sizeOpt.toUpperCase()}
    </ToggleButton>
  ))} */

  const handleColorChoice = (event: SelectChangeEvent<unknown>) : void => {
    const selectedColor = event.target.value
    router.push(`?color=${selectedColor}`, { scroll: false })
  }

  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)

  useEffect(() => {
    if (!selectedSizeFromURL || !selectedColorFromURL) return

    const fetchStock = async () => {
      setIsStockLoading(true)
      setStockLoadingError(null)

      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL_2}/api/products/stock/${productPattern.id}/${selectedSizeFromURL}`
        )
        if (res.ok) {
          setStock(await res.json())
        }
      } catch (error) {
        setStockLoadingError(
          (error as Error).message || 'Błąd pobierania informacji o stanie produktu'
        )
      }
      setIsStockLoading(false)
    }

    fetchStock()
  }, [selectedSizeFromURL, selectedColorFromURL])

  return (
    <ProductView
      productPattern={productPattern}
      selectedSize={selectedSizeFromURL}
      handleSizeChoice={handleSizeChoice}
      selectedSizeFromURL={selectedSizeFromURL}
      sizeOpts={sizeOpts}
      handleColorChoice={handleColorChoice}
      stock={stock}
      isStockLoading={isStockLoading}
      stockLoadingError={stockLoadingError}
    />
  )
}

export default ProductClientPageContainer
