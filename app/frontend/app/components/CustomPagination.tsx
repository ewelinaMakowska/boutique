"use client"

import Pagination from "@mui/material/Pagination"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useMediaQuery } from "@mui/material"
import { useTheme } from "@mui/material/styles"

type CustomPaginationProps = {
  total_items: number | string
  total_pages: number | string
  current_page: number | string
  page_size: number | string
  fetch_fn: (page: number) => Promise<any>
  on_items_update: (items: Array<any>) => void
}

const CustomPagination = ({
  total_items,
  total_pages,
  current_page,
  page_size,
  fetch_fn,
  on_items_update
}: CustomPaginationProps) => {
  const [page, setPage] = useState(Number(current_page))
  const [intTotalPages, setIntTotalPages] = useState(Number(total_pages))
  const [intPageSize, setIntPageSize] = useState(Number(page_size))
  const [intTotalItems, setIntTotalItems] = useState(Number(total_items))

  const router = useRouter()
  const searchParams = useSearchParams()
  const theme = useTheme()
  const isLargerScreen = useMediaQuery(theme.breakpoints.up("sm"))

  useEffect(() => {
    if (page !== Number(current_page)) setPage(Number(current_page))
  }, [current_page])

  const handleChange = async (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    await router.push(`?${params.toString()}`, { scroll: false })

    const res = await fetch_fn(value)
    if (!res) return
    console.log('res.data',res.data )
    setIntTotalPages(res.pagination.totalPages)
    setIntPageSize(res.pagination.pageSize)
    setIntTotalItems(res.pagination.totalItems)
    on_items_update(res.data)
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
