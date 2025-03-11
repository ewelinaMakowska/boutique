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
  parentFetchFn: (page: string, additionalParams: AdditionalParams) => Promise<any>
}

const CustomPagination = ({
  totalItems,
  totalPages,
  currentPage,
  pageSize,
  parentFetchFn,
}: CustomPaginationProps) => {
  const [intPage, setIntPage] = useState(Number(currentPage))
  const [intTotalPages, setIntTotalPages] = useState(Number(totalPages))
  const [intPageSize, setIntPageSize] = useState(Number(pageSize))
  const [intTotalItems, setIntTotalItems] = useState(Number(totalItems))

  const router = useRouter()
  const searchParams = useSearchParams()

 /*  const fetchAndGetPaginationInfo = async () => {
    const newParams = window.location.search
    const params = new URLSearchParams(newParams) 
    const _currentPage = params.get('page') || '1'
    const additionalParams = Object.fromEntries(searchParams.entries())
    delete additionalParams.page

    const res = await parentFetchFn(_currentPage, additionalParams)
    if (!res) return
    setIntTotalPages(res.pagination.totalPages)
    setIntPageSize(res.pagination.pageSize)
    setIntTotalItems(res.pagination.totalItems)
  } */

/*   useEffect(() => {
    setTimeout(() => fetchAndGetPaginationInfo())
  }, [searchParams.get('page')]) */
 
/*   useEffect(() => {
    console.log('pagination use effect, currentPage', currentPage)
    if (page !== Number(currentPage)) setPage(Number(currentPage))
  }, [currentPage]) */

/*   const handleChange = async (event: React.ChangeEvent<unknown>, value: number) => {
    console.log('handle pagination change')
    setIntPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    await router.push(`?${params.toString()}`, { scroll: false })
  } */

  const changePage = async (event: React.ChangeEvent<unknown>, value: number) => {
    console.log('pagination: change page', value)
    setIntPage(value)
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
