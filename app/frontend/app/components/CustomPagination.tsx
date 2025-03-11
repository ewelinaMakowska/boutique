"use client"

import Pagination from "@mui/material/Pagination"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"

interface CustomPaginationProps {
  currentPage: number | string
  totalPages: number | string
}

const CustomPagination = ({
  currentPage,
  totalPages,
}: CustomPaginationProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [intPage, setIntPage] = useState(Number(currentPage))
  const [intTotalPages, setIntTotalPages] = useState(Number(totalPages))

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
