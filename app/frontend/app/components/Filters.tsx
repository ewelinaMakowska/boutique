'use-client'

import { Button, IconButton, Drawer, Toolbar, Divider, FormControlLabel, FormGroup, Checkbox } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from "react"
import { FilterAlt, Close, Inbox, Mail } from '@mui/icons-material'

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
        className="filters-drawer"
      >
        <IconButton 
          aria-label="delete"
          onClick={() => toggleDrawer(false)}
          className="filters-drawer__close-btn"
        >
          <Close />
        </IconButton>
      <Divider />
      <h3>Filtry</h3>
      <Divider />

      <div className="filters-drawer__section">
        <h4>Kolor</h4>
        <div>
          <FormGroup>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Czarny" />
            <FormControlLabel control={<Checkbox />} label="Czerwony" />
            <FormControlLabel control={<Checkbox />} label="Zielony" />
          </FormGroup>
        </div>
      </div>
      

      
      <Divider />

      </Drawer>
      
    </div>
  )
}

export default Filters
