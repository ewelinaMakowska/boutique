'use-client'

import { FormControl, Select, MenuItem } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from "react"

interface SortOption {
  value: string,
  text: string
}

interface SortSelectProps {
  currentSort: string,
  defaultValue: string,
  sortOptions : Array<SortOption>
}

const SortSelect = ({
  currentSort,
  defaultValue,
  sortOptions,
}: SortSelectProps) => {
  const router = useRouter()
  const [intSortValue, setIntSortValue] = useState(currentSort)
  const searchParams = useSearchParams()
  //const prevSortRef = useRef<string | null>(null)

  useEffect(() => {
    setIntSortValue(currentSort)
  }, [currentSort])

  const changeSort = event => {
    console.log('sort: change sort')
    const newSortValue = event.target.value as string
    setIntSortValue(newSortValue)

    const params = new URLSearchParams(searchParams.toString())
    params.set("sort", newSortValue.toString())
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
