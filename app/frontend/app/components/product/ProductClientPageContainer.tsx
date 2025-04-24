'use client'

import { useEffect, useState } from 'react'
import ProductView from './ProductView'
import { useRouter, useSearchParams } from 'next/navigation'
import ProductPattern from '../../models/ProductPattern'
import { ProductPatternInterface } from '../../models/ProductPattern'
import { usePathname } from 'next/navigation'
import { SelectChangeEvent } from '@mui/material'

interface ProductClientPageContainerProps {
  productPatternInfo: ProductPatternInterface | null
}

const setColorOpts = (colorsFromDb : string) : Array<string> => {
  const resemblesArray = colorsFromDb[0] === '['
  return resemblesArray ? JSON.parse(colorsFromDb) : [JSON.parse(colorsFromDb)]
}

const setSizeOpts = (sizesFromDb: string) : Array<string> => {
  return JSON.parse(sizesFromDb).map(opt => ProductPattern.mapLetterSize(opt))
}

const ProductClientPageContainer = ({ productPatternInfo }: ProductClientPageContainerProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const productPattern = new ProductPattern(productPatternInfo)
  console.log('productPattern is', productPattern)

  const selectedSizeFromURL = searchParams.get('size')
  const sizeOpts = setSizeOpts(productPattern.sizes)
  const handleSizeChoice = (event: SelectChangeEvent<unknown>) : void => {
    const selectedSize : string = event.target.value as string
    router.push(`?size=${ProductPattern.mapLetterSize(selectedSize)}`, { scroll: false })
  }

  const selectedColorFromURL = searchParams.get('color')
  const colorOpts = setColorOpts(productPattern.colors)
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
      handleSizeChoice={handleSizeChoice}
      selectedSizeFromURL={selectedSizeFromURL}
      sizeOpts={sizeOpts}
      handleColorChoice={handleColorChoice}
      selectedColorFromURL={selectedColorFromURL}
      colorOpts={colorOpts}
      stock={stock}
      isStockLoading={isStockLoading}
      stockLoadingError={stockLoadingError}
    />
  )
}

export default ProductClientPageContainer
