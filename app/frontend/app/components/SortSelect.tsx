'use-client'

import { FormControl, Select, MenuItem } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from "react"

interface SortOption {
  value: string,
  text: string
}

interface SortSelectProps {
  value: string,
  defaultValue: string,
  sortOptions : Array<SortOption>
  parentOnSortChange: (...args: any[]) => any
}

const SortSelect = ({
  value,
  defaultValue,
  sortOptions,
  parentOnSortChange,
}: SortSelectProps) => {
  const router = useRouter()
  const [intValue, setIntValue] = useState(value)
  const searchParams = useSearchParams()
  //const prevSortRef = useRef<string | null>(null)

  const getSearchParamsAndFetch = () => {
    const newSearchParams = window.location.search
    const params = new URLSearchParams(newSearchParams) 
    const currentPage = params.get('page') || 1
    const additionalParams = Object.fromEntries(searchParams.entries())
    delete additionalParams.page
    parentOnSortChange(currentPage, additionalParams)
  }

  useEffect(() => {
    console.log('SortSelect: 1st useEffect')
    //const actualSortChange = prevSortRef.current !== null && (prevSortRef.current !== value)

    getSearchParamsAndFetch()

    //prevSortRef.current = value
  }, [searchParams.get('sort')])

  const intHandleSortChange = async event => {
    console.log('intHandleSortChange...')

    const newSortValue = event.target.value as string
    const newParams = new URLSearchParams(searchParams)
    const oldSortValue = searchParams.get('sort')
    if (oldSortValue === newSortValue) return
    if (Number(searchParams.get('page')) > 1) newParams.set('page', '1')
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
