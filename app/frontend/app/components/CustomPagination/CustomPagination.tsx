'use client'

import Pagination from '@mui/material/Pagination'
import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import styles from './CustomPagination.module.scss'

interface CustomPaginationProps {
  currentPage: number | string
  totalPages: number | string
}

const CustomPagination = ({ currentPage, totalPages }: CustomPaginationProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [intPage, setIntPage] = useState(Number(currentPage))

  useEffect(() => {
    setIntPage(Number(currentPage))
  }, [currentPage])

  const changePage = async (event: React.ChangeEvent<unknown>, value: number) => {
    setIntPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set('page', value.toString())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  return (
    <div className={styles['pagination-wrapper']}>
      <Pagination
        count={Number(totalPages)}
        page={intPage}
        shape="rounded"
        onChange={changePage}
        className={styles['pagination']}
        size="small"
      />
    </div>
  )
}

export default CustomPagination
