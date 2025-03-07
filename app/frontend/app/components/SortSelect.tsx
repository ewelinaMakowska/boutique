'use-client'

import { FormControl, Select, MenuItem, Snackbar } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState, useRef } from "react"

interface SortOption {
  value: string,
  text: string
}

interface SortSelectProps {
  value: string,
  defaultValue: string,
  sortOptions : Array<SortOption>
  onSortChange: any,
  scrollMode: boolean
}

const SortSelect = ({
  value,
  defaultValue,
  sortOptions,
  onSortChange,
  scrollMode
}: SortSelectProps) => {
  const router = useRouter()
  const [intValue, setIntValue] = useState(value)
  const [snackbarOpen, setSnackbarOpen] = useState(false)
  const searchParams = useSearchParams()
  const prevSortRef = useRef<string | null>(null)


  useEffect(() => {
    console.log('SortSelect: 1st useEffect')
    console.log('prevSortRef.current', prevSortRef.current)
    console.log('value - current sort', value)

    const params = new URLSearchParams(searchParams) 
    const page = params.get('page') || 1

    const actualSortChange = prevSortRef.current !== null && (prevSortRef.current !== value)
    const resetToFirstPage = (Number(page)) > 1 && actualSortChange

    if (!actualSortChange) {
      console.log('not actual sort change, returning')
    }

    setSnackbarOpen(true)

    if (!resetToFirstPage) {
      console.log('not resetting page to 1')
    } else {
      params.set('page', '1')
    }
   
    router.push(`?${params.toString()}`, { scroll: false })

    const additionalParams = Object.fromEntries(searchParams.entries())
    delete additionalParams.page
    onSortChange(1, additionalParams, scrollMode)
    prevSortRef.current = value
  }, [value])

  const intHandleSortChange = async event => {
    console.log('intHandleSortChange...')

    const newSortValue = event.target.value as string
    const newParams = new URLSearchParams(searchParams)
    const oldSortValue = searchParams.get('sort')
    if (oldSortValue === newSortValue) return

    newParams.set('sort', newSortValue)
    await router.push(`?${newParams.toString()}`, { scroll: false })
    setIntValue(newSortValue)    
  }
 
  return (
    <div>
    <Snackbar
      open={snackbarOpen}
      autoHideDuration={2000}
      message="Zmieniono sortowanie"
      onClose={() => setSnackbarOpen(false)}
    />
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
      </div>
  )
}

export default SortSelect
