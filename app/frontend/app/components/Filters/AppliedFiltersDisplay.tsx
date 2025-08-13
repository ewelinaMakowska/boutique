'use client'

import { Chip } from '@mui/material'
import { Close } from '@mui/icons-material'
import { useLang } from '../../contexts/LangContext'
import { useSearchParams, useRouter } from 'next/navigation'
import styles from './Filters.module.scss'
import { withCapitalLetter } from '../../utils/common'
import Filters from '../../models/Filters'
import { initialFiltersData } from '../../types/FiltersTypes'

interface AppliedFiltersDisplayProps {
  filtersData: initialFiltersData | null
}

type FilterEntry = [string, string]

const AppliedFiltersDisplay = ({ filtersData }: AppliedFiltersDisplayProps) => {
  if (!filtersData) return null

  const filters = new Filters(filtersData)

  const searchParams = useSearchParams()
  const router = useRouter()
  const lang = useLang()

  const isValueTruthy = (value: string): boolean => !['false', ''].includes(value)

  const getAppliedFilters = (): FilterEntry[] => {
    return filters?.availableFilters.flatMap((filter) => {
      const values = searchParams.getAll(filter)
      return values.filter(isValueTruthy).map((value) => [filter, value] as FilterEntry)
    })
  }

  const deleteFilter = (filterName: string, filterValue: string) => {
    const params = new URLSearchParams(searchParams.toString())
    const updatedValues = params.getAll(filterName).filter((val) => val !== filterValue)

    params.delete(filterName)
    updatedValues.forEach((val) => params.append(filterName, val))

    router.push(`?${params.toString()}`)
  }

  const appliedFilters = getAppliedFilters()

  return (
    <div className={styles['applied-filters-wrapper']}>
      {appliedFilters?.map(([filterKey, rawValue], index) => {
        const filterName = withCapitalLetter(lang.t(filterKey))
        const filterValue = lang.t(rawValue)
        const label = filterValue === 'true' ? filterName : `${filterName}: ${filterValue}`

        return (
          <Chip
            key={index}
            label={label}
            variant="outlined"
            onDelete={() => deleteFilter(filterKey, rawValue)}
            className={styles['filter-chip']}
            deleteIcon={<Close sx={{ fontSize: '14px !important' }} />}
          />
        )
      })}
    </div>
  )
}

export default AppliedFiltersDisplay
