'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'

import Filters from '../../models/Filters'
import ProductIndexTemplate from './ProductIndexTemplate'

import { usePathname } from 'next/navigation'

interface DressesClientIndexProps {
  initialResponse: Record<string, any>
  initialFiltersData: Record<string, any>
}

const DressesClientIndexContainer = ({
  initialResponse,
  initialFiltersData,
}: DressesClientIndexProps) => {
  const pathname = usePathname()
  console.log('pathname', pathname)
  
  const title = 'Sukienki'
  const [intDresses, setIntDresses] = useState(initialResponse?.data)
  const [intTotalPages, setIntTotalPages] = useState(initialResponse?.pagination.totalPages)

  const loaded = Array.isArray(initialResponse?.data)
  const noProducts = loaded && !initialResponse?.data.length

  const searchParams = useSearchParams()
  const currentPage = searchParams.get('page') || '1'
  const currentSort = searchParams.get('sort') || ''

  const filters: Filters | null = initialFiltersData ? new Filters(initialFiltersData.data) : null

  const sortOptions = [
    { value: '', text: 'Domyślne sortowanie' },
    { value: 'price_asc', text: 'Cena - od najniższej' },
    { value: 'price_desc', text: 'Cena - od najwyższej' },
    { value: 'new_first', text: 'Od najnowszych' },
    { value: 'old_first', text: 'Od najstarszych' },
  ]

  useEffect(() => {
    setIntDresses(initialResponse?.data)
    setIntTotalPages(initialResponse?.pagination.totalPages)
  }, [initialResponse])

  return (
    <ProductIndexTemplate
      title={title}
      products={intDresses}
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

export default DressesClientIndexContainer
