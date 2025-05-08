'use-client'

import { FormControl, Select, MenuItem, useMediaQuery, useTheme } from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from 'react'

interface SortOption {
  value: string
  text: string
}

interface SortSelectProps {
  currentSort: string
  defaultValue: string
  sortOptions: Array<SortOption>
}

const SortSelect = ({ currentSort, defaultValue, sortOptions }: SortSelectProps) => {
  const router = useRouter()
  const [intSortValue, setIntSortValue] = useState(currentSort)
  const searchParams = useSearchParams()
  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))
  const styles = isSmallScreen 
    ? { textAlign: 'center' }
    : {}

  const changeSort = (event) => {
    const newSortValue = event.target.value as string
    setIntSortValue(newSortValue)

    const params = new URLSearchParams(searchParams.toString())
    params.set('sort', newSortValue.toString())
    router.push(`?${params.toString()}`, { scroll: false })
  }

  return (
    <FormControl 
      fullWidth
    >
      <Select 
        value={intSortValue} 
        defaultValue={defaultValue} 
        onChange={changeSort} 
        displayEmpty
        sx={styles}
      >
        {sortOptions.map(opt => (
          <MenuItem 
            key={opt.value} 
            value={opt.value}
          >
            {opt.text}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  )
}

export default SortSelect
