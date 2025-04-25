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
  const handleSizeChoice = (event: SelectChangeEvent<unknown>) : void => {
    const selectedSize : string = event.target.value as string
    const params = new URLSearchParams(searchParams.toString())
    params.set('size', selectedSize.toString().toLowerCase())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const selectedColorFromURL = searchParams.get('color')
  console.log('selectedColorFromURL', selectedColorFromURL)
  const handleColorChoice = (event: SelectChangeEvent<unknown>) : void => {
    const selectedColor = event.target.value
    const params = new URLSearchParams(searchParams.toString())
    params.set('color', selectedColor.toString())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  const definingAttrsMapping = {
    color: selectedColorFromURL,
    size: selectedSizeFromURL
  }

  const areDefiningAttrsDefined = () => {
    if (!productPattern.definingAttrs.length) return true

    const definingAttrs = Object.fromEntries(
      Object.entries(definingAttrsMapping).filter(([key]) => productPattern.definingAttrs.includes(key))
    )

    const lackOfImportantAttr = Object.values(definingAttrs).includes(null) || Object.values(definingAttrs).includes('')

    return !lackOfImportantAttr
  }

  const defined = areDefiningAttrsDefined()

  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)

  const fetchStock = async () => {
    setIsStockLoading(true)
    setStockLoadingError(null)

    try {
      const params = {
        productPatternId: productPattern.id,
        size: selectedSizeFromURL || '',
        color: selectedColorFromURL || ''
      }
      
      const res = await ReqSender.sendGetClient('products/stock', params)
      console.log('RES', res)
      if (res?.data.stock) setStock(await res.data.stock)
    } catch (error) {
      console.error('Błąd pobierania stanu produktu:', error, error.details)
      setStockLoadingError(
        (error as Error).message || 'Błąd pobierania informacji o stanie produktu'
      )
    }
    setIsStockLoading(false)
  }

  useEffect(() => {
    if (!defined) return
    fetchStock()
  }, [defined])

  return (
    <ProductView
      productPattern={productPattern}
      handleSizeChoice={handleSizeChoice}
      selectedSizeFromURL={selectedSizeFromURL}
      handleColorChoice={handleColorChoice}
      selectedColorFromURL={selectedColorFromURL}
      stock={stock}
      isStockLoading={isStockLoading}
      stockLoadingError={stockLoadingError}
    />
  )
}

export default ProductClientPageContainer
