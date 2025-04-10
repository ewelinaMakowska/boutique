"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from 'next/navigation'

import Filters from "../../models/Filters"
import DressesClientIndexView from "./DressesClientIndexView"

interface DressesClientIndexProps {
  initialResponse: any,
  initialFiltersData: any,
}

const DressesClientIndexContainer = ({
  initialResponse,
  initialFiltersData,
}: DressesClientIndexProps) => {
  const [intDresses, setIntDresses] = useState(initialResponse.data)
  const [intLoading, setIntLoading] = useState(false)
  const [intTotalPages, setIntTotalPages] = useState(initialResponse.pagination.totalPages)

  const [loaded, setLoaded] = useState(Array.isArray(initialResponse.data))
  const [noProducts, setNoProducts] = useState(false)

  const searchParams = useSearchParams()
  const currentPage = searchParams.get('page') || '1'
  const currentSort = searchParams.get('sort') || ''

  const filters: Filters | null = initialFiltersData ? new Filters(initialFiltersData.data) : null

  const sortOptions = [
    { value: '', text: 'Domyślne sortowanie' },
    { value: "price_asc", text: 'Cena - od najniższej' },
    { value: 'price_desc', text: 'Cena - od najwyższej' },
    { value: 'new_first', text: 'Od najnowszych' },
    { value: 'old_first', text: 'Od najstarszych' },
  ]

  useEffect(() => {
    setIntDresses(initialResponse.data)
    setIntTotalPages(initialResponse.pagination.totalPages)
  }, [initialResponse])

  return (
    <DressesClientIndexView
      dresses={intDresses}
      loading={intLoading}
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