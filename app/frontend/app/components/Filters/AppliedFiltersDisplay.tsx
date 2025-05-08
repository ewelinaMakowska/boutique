'use client'

import { Chip } from '@mui/material'
import { Close } from '@mui/icons-material'
import { useLang } from '../../contexts/LangContext'
import { useSearchParams, useRouter } from 'next/navigation'
import styles from './Filters.module.scss'
import { withCapitalLetter } from '../../utils/common'
import Filters from '../../models/Filters'

interface AppliedFiltersDisplayProps {
  filters: Filters
}

const AppliedFiltersDisplay = ({
  filters,
}: AppliedFiltersDisplayProps) => {
  const searchParams = useSearchParams()
  const router = useRouter()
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

  const deleteFilter = (filterName: string, filterValue: string) => {
    const params = new URLSearchParams(searchParams.toString())
    const paramsOfName = params.getAll(filterName)
  
    params.delete(filterName)
  
    paramsOfName
      .filter(p => p !== filterValue)
      .forEach(p => params.append(filterName, p))
  
    router.push(`?${params.toString()}`)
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
            onDelete={() => deleteFilter(filter[0], filter[1])}
            className={styles['filter-chip']}
            deleteIcon={<Close sx={{ fontSize: '14px !important' }} />}
          />
        )
      })}
    </div>
  )
}

export default AppliedFiltersDisplay
