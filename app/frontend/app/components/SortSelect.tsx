'use-client'

import { FormControl, InputLabel, Select, MenuItem, useMediaQuery } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from "react"

interface SortOption {
  value: string,
  text: string
}

interface SortSelectProps {
  value: string,
  defaultValue: string,
  sortOptions : Array<SortOption>
  onSortChange: any,
}

const SortSelect = ({
  value,
  defaultValue,
  sortOptions,
  onSortChange
}: SortSelectProps) => {
  const router = useRouter()
  const [intValue, setIntValue] = useState(value)
  const searchParams = useSearchParams()

  const intHandleSortChange = async event => {
    const newSortValue = event.target.value as string
    const newParams = new URLSearchParams(searchParams)
    const oldSortValue = searchParams.get('sort')
    if (oldSortValue === newSortValue) return

    newParams.set('sort', newSortValue)
    newParams.set('page', 1)
    await router.push(`?${newParams.toString()}`, { scroll: false })
    setIntValue(newSortValue)
    await onSortChange(newSortValue)
  }
 
  return (
    <FormControl 
      fullWidth
    >
        <Select
          value={intValue}
          defaultValue={defaultValue}
          onChange={intHandleSortChange}
          displayEmpty
        >
          {
            sortOptions.map((opt, i) =>
              (<MenuItem 
                key={i}
                value={opt.value}
              >
                {opt.text}
              </MenuItem>)
            )
          }
        </Select>
      </FormControl>
  )
}

export default SortSelect
