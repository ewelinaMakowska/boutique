"use client"

import Pagination from "@mui/material/Pagination"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useMediaQuery } from "@mui/material"
import { useTheme } from "@mui/material/styles"

type CustomPaginationProps = {
  totalItems: number | string
  totalPages: number | string
  currentPage: number | string
  pageSize: number | string
  fetchFn: (page: number, additionalParams: Record<string, unknown>) => Promise<any>
  additionalParams: Record<string, unknown>,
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
  const theme = useTheme()
  const isLargerScreen = useMediaQuery(theme.breakpoints.up("sm"))

  useEffect(() => {
    if (page !== Number(currentPage)) setPage(Number(currentPage))
  }, [currentPage])

  const handleChange = async (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    await router.push(`?${params.toString()}`, { scroll: false })

    const res = await fetchFn(value, additionalParams)
    if (!res) return
    console.log('res.data',res.data )
    setIntTotalPages(res.pagination.totalPages)
    setIntPageSize(res.pagination.pageSize)
    setIntTotalItems(res.pagination.totalItems)
    onItemsUpdate(res.data)
  }

  if (isLargerScreen) {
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
}

export default CustomPagination
