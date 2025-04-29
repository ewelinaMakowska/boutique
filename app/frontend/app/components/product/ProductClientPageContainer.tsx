'use client'

import { useEffect, useState } from 'react'
import ProductView from './ProductView'
import { useRouter, useSearchParams } from 'next/navigation'
import ProductPattern from '../../models/ProductPattern'
import { ProductPatternInterface } from '../../models/ProductPattern'
import { usePathname } from 'next/navigation'
import { SelectChangeEvent } from '@mui/material'
import { ProductInterface } from '../../models/Product'

interface ProductClientPageContainerProps {
  productPatternInfo: {productPattern: ProductPatternInterface, products: Array<ProductInterface>} | null
}

const ProductClientPageContainer = ({ productPatternInfo }: ProductClientPageContainerProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [productPattern, setProductPattern] = useState(new ProductPattern(productPatternInfo))
  const [product, setProduct] = useState(null)
  const [defined, setDefined] = useState(false)

  console.log('productPattern iss', productPattern)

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
    params.delete('size')
    router.push(`?${params.toString()}`, { scroll: false })

    productPattern.setSizeOptsByColor(selectedColor as string)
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

  const updateProduct = () => {
    const product = productPattern.productOfSizeAndColor(selectedSizeFromURL, selectedColorFromURL)
    setProduct(product)
  } 

  useEffect(() => {
    if (!productPattern || !defined) setProduct(null)
    setDefined(areDefiningAttrsDefined())
  }, [productPattern.definingAttrs])

  useEffect(() => {
    if (!productPattern || !defined) setProduct(null)
    if (selectedColorFromURL) productPattern.setSizeOptsByColor(selectedColorFromURL as string)

    const product = productPattern.productOfSizeAndColor(selectedSizeFromURL, selectedColorFromURL)
    setProduct(product)
  }, [defined, selectedColorFromURL, selectedSizeFromURL])

  return (
    <ProductView
      productPattern={productPattern}
      product={product}
      handleSizeChoice={handleSizeChoice}
      selectedSizeFromURL={selectedSizeFromURL}
      handleColorChoice={handleColorChoice}
      selectedColorFromURL={selectedColorFromURL}
    />
  )
}

export default ProductClientPageContainer
