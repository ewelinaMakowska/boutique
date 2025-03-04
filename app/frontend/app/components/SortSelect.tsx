'use-client'

import { FormControl, InputLabel, Select, MenuItem, useMediaQuery } from "@mui/material"
import { useRouter } from 'next/navigation'
import { useState } from "react"

interface SortOption {
  value: string,
  text: string
}

interface SortSelectProps {
  value: string,
  defaultValue: string,
  sortOptions : Array<SortOption>
  searchParams: { [key: string]: string | undefined }
}

const SortSelect = ({
  value,
  defaultValue,
  sortOptions,
  searchParams
}: SortSelectProps) => {
  const router = useRouter()
  const [intValue, setIntValue] = useState(value)

  const intHandleSortChange = async event => {
    const newSortValue = event.target.value as string
    const newParams = new URLSearchParams(searchParams as { [key: string]: string | undefined })
    newParams.set('sort', newSortValue)
    await router.push(`?${newParams.toString()}`, { scroll: false })
    setIntValue(newSortValue)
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
