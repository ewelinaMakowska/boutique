'use client'

import { Button, IconButton, Drawer, Divider } from '@mui/material'
import { FilterAlt, Close } from '@mui/icons-material'
import FiltersCheckboxes from './FilterCheckboxes'
import FiltersSwitch from './FiltersSwitch'
import { Filter } from '../../types/FiltersTypes'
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
  console.log('filters', filters, searchParams.toString())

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

  readFiltersFromUrl()
  return (
    <div>
      nałożone filtry
    </div>
  )
}

export default AppliedFiltersDisplay
