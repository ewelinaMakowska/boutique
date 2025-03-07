'use-client'

import { Button, IconButton, Drawer, Toolbar, Divider, FormControlLabel, FormGroup, Checkbox } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from "react"
import { FilterAlt, Close, Inbox, Mail } from '@mui/icons-material'

interface FiltersProps {

}

const Filters = ({

}: FiltersProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  const availableFilters = ['color', 'length']

  const [filters, setFilters] = useState({
    colors: [],
    length: []
  })

  const toggleDrawer = value => {
    if (value) {
      setOpen(value)
      return
    }
    setOpen(!open)
  }
 
  const handleColorsChange = event => {
    const { value, checked } = event.target
     setFilters((prev) => {
      return {
        ...prev,
        colors : checked 
          ? [...prev.colors, value]
          : prev.colors.filter(item => item !== value)
      }
     })
     intHandleFiltersChange()
  }

  const handleLengthChange = event => {
    const { value, checked } = event.target
     setFilters((prev) => {
      return {
        ...prev,
        length : checked 
          ? [...prev.colors, value]
          : prev.colors.filter(item => item !== value)
      }
     })
     intHandleFiltersChange()
  }

  const getFiltersFromUrl = () => {
    const currentFilters = []

    Array.from(searchParams.entries()).map(entry => {
      const urlFilter = {
        name: entry[0],
        value: entry[1]
      }
      if (urlFilter.value && availableFilters.includes(urlFilter.name)) currentFilters.push(urlFilter)
    })

    console.log('currentFilters', currentFilters)
    return currentFilters
  }

  const createFilters =  () => {
    //odczytać aktualne parametry
    //odczytać filtry z parametrów
    //zmienić url
    const newParams = new URLSearchParams(searchParams)

  }

  //na początku odczytać filtry z parametrów
  getFiltersFromUrl()
  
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
            <FormControlLabel 
              control={<Checkbox value="black" onChange={handleColorsChange} />} label="Czarny" 
            />
            <FormControlLabel 
              control={<Checkbox value="red" onChange={handleColorsChange} />} 
              label="Czerwony" 
            />
            <FormControlLabel 
              control={<Checkbox value="green" onChange={handleColorsChange} />} 
              label="Zielony" 
            />
          </FormGroup>
        </div>
      </div>

      <div className="filters-drawer__section">
        <h4>Długość</h4>
        <div>
          <FormGroup>
            <FormControlLabel 
              control={<Checkbox value="mini" onChange={handleColorsChange} />} label="Mini" 
            />
            <FormControlLabel 
              control={<Checkbox value="midi" onChange={handleColorsChange} />} 
              label="Midi" 
            />
            <FormControlLabel 
              control={<Checkbox value="maxi" onChange={handleColorsChange} />} 
              label="Maxi" 
            />
          </FormGroup>
        </div>
      </div>
      
      <Divider />

      </Drawer>
      
    </div>
  )
}

export default Filters
