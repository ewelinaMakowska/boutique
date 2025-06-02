'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Filters from '../../models/Filters'
import ProductIndexTemplate from './ProductIndexTemplate'

interface ProductClientIndexProps {
  initialResponse: Record<string, any>
  initialFiltersData: Record<string, any>
  pageTitle: string
  sortOptions: { value: string; text: string }[]
}

const ProductClientIndexContainer = ({
  initialResponse,
  initialFiltersData,
  pageTitle,
  sortOptions
}: ProductClientIndexProps) => {  
  const [intProducts, setintProducts] = useState(initialResponse?.data)
  const [intTotalPages, setIntTotalPages] = useState(initialResponse?.pagination?.totalPages)

  const loaded = Array.isArray(initialResponse?.data)
  const noProducts = loaded && !initialResponse?.data.length

  const searchParams = useSearchParams()
  const currentPage = searchParams.get('page') || '1'
  const currentSort = searchParams.get('sort') || ''

  const filters: Filters | null = initialFiltersData ? new Filters(initialFiltersData.data) : null

  useEffect(() => {
    setintProducts(initialResponse?.data)
    setIntTotalPages(initialResponse?.pagination?.totalPages)
  }, [initialResponse])

  return (
    <ProductIndexTemplate
      title={pageTitle}
      products={intProducts}
      totalPages={intTotalPages}
      loaded={loaded}
      noProducts={noProducts}
      currentPage={currentPage}
      currentSort={currentSort}
      sortOptions={sortOptions}
      filters={filters}
    />
  )
}

export default ProductClientIndexContainer
