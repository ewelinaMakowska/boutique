"use client"

import Pagination from "@mui/material/Pagination"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

interface CustomPaginationProps {
  currentPage: number | string
  totalPages: number | string
  totalItems: number | string
  pageSize: number | string
}

const CustomPagination = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
}: CustomPaginationProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [intPage, setIntPage] = useState(Number(currentPage))
  const [intTotalPages, setIntTotalPages] = useState(Number(totalPages))

  //const [intPageSize, setIntPageSize] = useState(Number(pageSize))
  //const [intTotalItems, setIntTotalItems] = useState(Number(totalItems))

  useEffect(() => {
    setIntPage(Number(currentPage))
  }, [currentPage])

  const changePage = async (event: React.ChangeEvent<unknown>, value: number) => {
    console.log('pagination: change page', value)
    setIntPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  return (
    <Pagination
      count={Number(intTotalPages)}
      page={intPage}
      shape="rounded"
      onChange={changePage}
      className="pagination"
    />
  )
}

export default CustomPagination
