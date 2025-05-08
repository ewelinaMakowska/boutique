'use client'

import { Chip } from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { useSearchParams } from 'next/navigation'
import styles from './Filters.module.scss'
import { withCapitalLetter } from '../../utils/common'

interface AppliedFiltersDisplayProps {
  filters: any
}

const AppliedFiltersDisplay = ({
  filters,
}: AppliedFiltersDisplayProps) => {
  const searchParams = useSearchParams()
  const lang = useLang()

  const isValueTruthy = (value: string): boolean => !['false', ''].includes(value)

  const handleFilterValuesArray = (values: Array<string>, filter, appliedFilters) => {
    for (const val of values) {
      if (isValueTruthy(val)) appliedFilters.push([filter, val])
    }
  }

  const readFiltersFromUrl = () => {
    const appliedFilters = []
    const availableFilters = filters.availableFilters

    for (const el of availableFilters)  {
      const values = searchParams.getAll(el)
      if (values.length) handleFilterValuesArray(values, el, appliedFilters)
    }
    return appliedFilters
  }

  const appliedFilters = readFiltersFromUrl()

  return (
    <div className={styles['applied-filters-wrapper']}>
      {appliedFilters.map((filter, i) => {
        const filterName = withCapitalLetter(lang.t(filter[0]))
        const filterValue = lang.t(filter[1])
        const displayFilterValue = filterValue === 'true' ? '' : `: ${filterValue}`
        const label = `${filterName}${displayFilterValue}`

        return (
          <Chip 
            label={label}
            key={i}
            variant='outlined'
          />
        )
      })}
    </div>
  )
}

export default AppliedFiltersDisplay
