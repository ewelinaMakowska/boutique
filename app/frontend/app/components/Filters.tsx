'use-client'

import { Button, Drawer } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from "react"
import { FilterAlt } from '@mui/icons-material'

interface FiltersProps {

}

const Filters = ({

}: FilterProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  const intHandleFiltersChange = async event => {
    const newParams = new URLSearchParams(searchParams)
    //const oldSortValue = searchParams.get('sort')
    //if (oldSortValue === newSortValue) return
  }

  const toggleDrawer = value => {
    if (value) {
      setOpen(value)
      return
    }
    setOpen(!open)
  }
 
  return (
    <div>
      <Button 
        onClick={toggleDrawer}
        variant="outlined"
        size='large'
        startIcon={<FilterAlt className="filters-btn__icon" />}
        className="filters-btn"
      >
          Filtry
      </Button>
      <Drawer 
        open={open} 
        onClose={toggleDrawer}
      >
        <button onClick={() => toggleDrawer(false)}>close</button>
        lista
      </Drawer>
    </div>
  )
}

export default Filters
