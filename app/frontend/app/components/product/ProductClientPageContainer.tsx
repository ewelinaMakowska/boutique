'use client'

import { useEffect, useState } from 'react'
import ProductView from './ProductView'
import { useRouter, useSearchParams } from 'next/navigation'

interface ProductPattern {
  id: string,
  name: string,
  price: string,
  image: string,
  description: string
  categoryId: string,
  length: string,
  material: string
  sizes: string,
  colors: string,
  defaultSize: string,
  defaultColor: string | null 
  emptyStocks: string,
  novelty: boolean,
}

interface ProductClientPageContainerProps {
  productPattern: ProductPattern
}

const ProductClientPageContainer = ({ productPattern }: ProductClientPageContainerProps) => {
  const [stock, setStock] = useState<number | null>(null)
  const [isStockLoading, setIsStockLoading] = useState(true)
  const [stockLoadingError, setStockLoadingError] = useState<string | null>(null)

  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedSizeFromURL = searchParams.get('size')

  const isProductPatternAvailable = productPattern !== null 

  const handleSizeChoice = (event: React.MouseEvent<HTMLInputElement>) => {
    const selectedSize = (event.target as HTMLInputElement).value
    router.push(`?size=${selectedSize}`, { scroll: false })
  }

  useEffect(() => {
    if (!selectedSizeFromURL) return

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
  }, [selectedSizeFromURL])

  return (
    <ProductView
      productPattern={productPattern}
      isProductPatternAvailable={isProductPatternAvailable}
      selectedSize={selectedSizeFromURL}
      handleSizeChoice={handleSizeChoice}
      stock={stock}
      isStockLoading={isStockLoading}
      stockLoadingError={stockLoadingError}
    />
  )
}

export default ProductClientPageContainer
