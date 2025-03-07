'use-client'

import { Button, IconButton, Drawer, Toolbar, Divider, FormControlLabel, FormGroup, Checkbox } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState } from "react"
import { FilterAlt, Close, Inbox, Mail } from '@mui/icons-material'

interface FiltersProps {

}

type Entry = [string, string]
interface urlFilterObj {
  name: typeof availableFilters[number],
  value: string
}

const Filters = ({

}: FiltersProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  const availableFilters = ['color', 'length']

  const [filters, setFilters] = useState({
    color: [],
    length: []
  })

  const toggleDrawer = value => {
    if (value) {
      setOpen(value)
      return
    }
    setOpen(!open)
  }
 
  const changeColorInState = event => {
    const { value, checked } = event.target
     setFilters((prev) => {
      return {
        ...prev,
        color : checked 
          ? [...prev.color, value]
          : prev.color.filter(item => item !== value)
      }
     })
  }

  const toggleColorInUrl = event => {
    console.log('toggle color in url')
    const { value, checked } = event.target

    const newQueryParams = new URLSearchParams(searchParams)
    console.log('newQueryParams', newQueryParams)
    const currentColorParams = newQueryParams.getAll("color")

    if (checked) {
      newQueryParams.set('color', value)
      const updatedColorParams = currentColorParams.filter(item => item === value)
      //dołącz nowy kolor do updated a updated do new
    } else {
      //usuń param z wartością value
      const updatedColorParams = currentColorParams.filter(item => item === value)
      newQueryParams.delete('color')
      //dołącz updatedColorParams do newQueryParams
    }

    //router.push(`?${newQueryParams.toString()}`, { scroll: false })
  }

  const changeLengthInState = event => {
    const { value, checked } = event.target
     setFilters((prev) => {
      return {
        ...prev,
        length : checked 
          ? [...prev.color, value]
          : prev.color.filter(item => item !== value)
      }
     })
  }

  const getQueryParamsFromUrl : Array<Entry> = () => {
    return Array.from(searchParams.entries())
  }

  const getNonFilterQueryParamsFromUrl : Array<Entry> = (queryParams: Array<Entry>) => {
    return queryParams.map(qp => {
      if (!availableFilters.includes(qp[0])) return qp
    })
  }

  const getFiltersFromUrl: Array<urlFilterObj> = (queryParams: Array<Entry>) => {
    const currentFilters = []

    queryParams.map(entry => {
      const urlFilter: urlFilterObj = {
        name: entry[0],
        value: entry[1]
      }
      if (urlFilter.value && availableFilters.includes(urlFilter.name)) currentFilters.push(urlFilter)
    })

    console.log('currentFilters', currentFilters)
    return currentFilters
  }

  const markFiltersFromUrlInUI = (filtersFromUrl: Array<urlFilterObj>) => {
    filtersFromUrl.map(item => {
      if (item.name === 'color') {

      }
    })
  }

  //może przy zmianie filtra w UI zmieniać url?

  const createNewFiltersObj = () => {
    /*
      Filtry wybrane w UI: {
        color: ['black', 'red']
        length: []
      } 
    */

  }

  const createParamsFromFiltersObj = () => {
    /* 
      1: {
        color: ['black', 'red']
        length: []
      }
      2: color=red&color=black
    */
  }

  const createNewQueryParams = () => {

  }

  const queryParams = getQueryParamsFromUrl()
  getFiltersFromUrl(queryParams)
  getNonFilterQueryParamsFromUrl(queryParams)
  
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
              control={
                <Checkbox 
                  value="black" 
                  onChange={toggleColorInUrl} 
                  checked={false}
                  />} 
              label="Czarny" 
            />
            <FormControlLabel 
              control={
                <Checkbox 
                  value="red" 
                  onChange={toggleColorInUrl} 
                  checked={false}
                />} 
              label="Czerwony" 
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="green" 
                onChange={toggleColorInUrl} 
                checked={false}
              />} 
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
              control={
              <Checkbox 
                value="mini" 
                onChange={changeLengthInState} />} 
                label="Mini" 
                checked={false}
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="midi" 
                onChange={changeLengthInState} />} 
                label="Midi" 
                checked={false}
              />
            <FormControlLabel 
              control={
              <Checkbox 
                value="maxi" 
                onChange={changeLengthInState} 
                checked={false}
              />} 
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
