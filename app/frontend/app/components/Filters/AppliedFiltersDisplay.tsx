'use client'

import { Chip } from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { useSearchParams } from 'next/navigation'
import styles from './Filters.module.scss'

interface AppliedFiltersDisplayProps {
  filters: any
}

const AppliedFiltersDisplay = ({
  filters,
}: AppliedFiltersDisplayProps) => {
  const searchParams = useSearchParams()
  const lang = useLang()

  const readFiltersFromUrl = () => {
    const appliedFilters = []
    const availableFilters = filters.availableFilters

    for (const el of availableFilters)  {
      const values = searchParams.getAll(el)
      if (values.length) {
        for (const val of values) appliedFilters.push([el, val])
      }
    }
    return appliedFilters
  }

  const appliedFilters = readFiltersFromUrl()

  return (
    <div className={styles['applied-filters-wrapper']}>
      {appliedFilters.map((filter, i) => {
        return (
          <Chip 
            label={`${filter[0]}: ${filter[1]}`}
            key={i}
            variant='outlined'
          />
        )
      })}
    </div>
  )
}

export default AppliedFiltersDisplay
