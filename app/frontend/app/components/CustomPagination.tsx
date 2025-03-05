"use client"

import Pagination from "@mui/material/Pagination"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

interface CustomPaginationProps {
  totalItems: number | string
  totalPages: number | string
  currentPage: number | string
  pageSize: number | string
}

const CustomPagination = ({
  totalItems,
  totalPages,
  currentPage,
  pageSize,
}: CustomPaginationProps) => {
  const [page, setPage] = useState(Number(currentPage))

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (page !== Number(currentPage)) setPage(Number(currentPage))
  }, [currentPage])

  const handleChange = async (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    await router.push(`?${params.toString()}`, { scroll: false })
  }

  return (
    <Pagination
      count={Number(totalPages)}
      page={page}
      shape="rounded"
      onChange={handleChange}
      className="pagination"
    />
  )
}

export default CustomPagination
