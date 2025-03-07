"use client"

import Pagination from "@mui/material/Pagination"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

interface AdditionalParams {
  [paramName: string]: any
}

interface CustomPaginationProps {
  totalItems: number | string
  totalPages: number | string
  currentPage: number | string
  pageSize: number | string
  fetchFn: (page: string, additionalParams: AdditionalParams) => Promise<any>
  additionalParams: AdditionalParams
  onItemsUpdate: (items: Array<any>) => void
}

const CustomPagination = ({
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  fetchFn,
  additionalParams,
  onItemsUpdate
}: CustomPaginationProps) => {
  const [page, setPage] = useState(Number(currentPage))
  const [intTotalPages, setIntTotalPages] = useState(Number(totalPages))
  const [intPageSize, setIntPageSize] = useState(Number(pageSize))
  const [intTotalItems, setIntTotalItems] = useState(Number(totalItems))

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    console.log('pagination use effect, currentPage', currentPage)
    if (page !== Number(currentPage)) setPage(Number(currentPage))
  }, [currentPage])

  const handleChange = async (event: React.ChangeEvent<unknown>, value: number) => {
    console.log('handle pagination change')
    setPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    await router.push(`?${params.toString()}`, { scroll: false })

    const res = await fetchFn(value.toString(), additionalParams)
    if (!res) return
    console.log('res.data',res.data )
    setIntTotalPages(res.pagination.totalPages)
    setIntPageSize(res.pagination.pageSize)
    setIntTotalItems(res.pagination.totalItems)
    onItemsUpdate(res.data)
  }

  return (
    <Pagination
      count={Number(intTotalPages)}
      page={page}
      shape="rounded"
      onChange={handleChange}
      className="pagination"
    />
  )
}

export default CustomPagination
