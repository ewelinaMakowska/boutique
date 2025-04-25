'use client'

import { useEffect, useState } from 'react'
import ProductView from './ProductView'
import { useRouter, useSearchParams } from 'next/navigation'
import ProductPattern from '../../models/ProductPattern'
import { ProductPatternInterface } from '../../models/ProductPattern'
import ReqSender from '../../api/reqSender'
import { usePathname } from 'next/navigation'
import { SelectChangeEvent } from '@mui/material'

interface ProductClientPageContainerProps {
  productPatternInfo: ProductPatternInterface | null
}

const ProductClientPageContainer = ({ productPatternInfo }: ProductClientPageContainerProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const productPattern = new ProductPattern(productPatternInfo)
  console.log('productPattern iss', productPattern)
  console.log('typeof sizes', typeof productPattern.sizes)

  const selectedSizeFromURL = searchParams.get('size')
  const sizeOpts = productPattern.sizeOpts
  const handleSizeChoice = (event: SelectChangeEvent<unknown>) : void => {
    const selectedSize : string = event.target.value as string
    const params = new URLSearchParams(searchParams.toString())
    params.set('size', selectedSize.toString().toLowerCase())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const selectedColorFromURL = searchParams.get('color')
  const colorOpts = productPattern.colorOpts
  const handleColorChoice = (event: SelectChangeEvent<unknown>) : void => {
    const selectedColor = event.target.value
    const params = new URLSearchParams(searchParams.toString())
    params.set('color', selectedColor.toString())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)

  const fetchStock = async () => {
    setIsStockLoading(true)
    setStockLoadingError(null)

    try {
      const params = {
        productPatternId: productPattern.id,
        size: selectedSizeFromURL,
        color: selectedColorFromURL
      }
      
      const res = await ReqSender.sendGetClient('products/stock', params)
      console.log('RES', res)
      if (res?.data.stock) setStock(await res.data.stock.json())
    } catch (error) {
      console.error('Błąd pobierania stanu produktu:', error, error.details)
      setStockLoadingError(
        (error as Error).message || 'Błąd pobierania informacji o stanie produktu'
      )
    }
    setIsStockLoading(false)
  }

  useEffect(() => {
    if (!selectedSizeFromURL || !selectedColorFromURL) return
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
