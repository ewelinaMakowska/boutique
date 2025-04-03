'use-client'

import { Button, IconButton, Drawer, Divider, FormControlLabel, FormGroup, Checkbox } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from "react"
import { FilterAlt, Close } from '@mui/icons-material'
import { areParamsChanged } from "../utils/validations"

interface FiltersProps {
  availableFilters,
  filtersConfig
}

const Filters = ({
  availableFilters,
  filtersConfig
}: FiltersProps) => {
  console.log('FILTERS', availableFilters)
  console.log('FILTERS config', filtersConfig)

  const router = useRouter()
  const searchParams = useSearchParams()

  const [open, setOpen] = useState(false)

  const initFiltersObj = () => {
    const newFilters = {}
    for (let el of availableFilters) { newFilters[el] = searchParams.getAll(el) }
    return newFilters
  }

  const [currentFilters, setCurrentFilters] = useState(initFiltersObj)

  const toggleDrawer = value => {
    if (value) {
      setOpen(value)
      return
    }
    setOpen(!open)
  }

  const validateFilter = (value: any, filterKind: string) => {
    return filtersConfig[filterKind].available.includes(value) ? value : null
  }

  //read filter values from url and apply to state
  useEffect(() => {
    console.log('filters search params use effect')
    const newFilters = {}

    for (let el of availableFilters) { newFilters[el] = searchParams.getAll(el) }
    if(areParamsChanged(currentFilters, newFilters)) {
      console.log("FILTERS HAVE CHANGED", currentFilters, newFilters)
      setCurrentFilters(newFilters)
      console.log('CURRENT FILTERS', currentFilters)
    }
  }, [searchParams])

  //read filters state and apply to url
  useEffect(() => {
    console.log('filters current filters use effect')
    //updateUrlWithFilters(currentFilters)
  }, [currentFilters])
 
  const updateUrlWithFilters = (newFilters: typeof currentFilters) => {
    const newQueryParams = new URLSearchParams(searchParams)

    newQueryParams.delete('color')
    newQueryParams.delete('length')

    const validatedNewColorFilters = newFilters.color.filter(item => item === validateFilter(item, 'color'))
    const validatedNewLengthFilters = newFilters.length.filter(item => item === validateFilter(item, 'length'))

    validatedNewColorFilters.forEach(color => newQueryParams.append('color', color))
    validatedNewLengthFilters.forEach(length => newQueryParams.append('length', length))

    router.push(`?${newQueryParams.toString()}`, { scroll: false })
  }

  const toggleFilterInState = (event: React.ChangeEvent<HTMLInputElement>, filterType: string) => {
    const { value, checked } = event.target
    console.log(`toggleColorInState, value: ${value}; checked: ${checked}`)
    console.log('filter type', filterType )
    console.log('current state', currentFilters.color)

    if (checked) {
      const newValue = validateFilter(value, filterType)
      if (newValue === null) return

      setCurrentFilters(prev => {
        const newFilters = { 
          ...prev,
          [filterType]: [...prev[filterType], newValue]
        }
        return newFilters
      })
    } else {
      setCurrentFilters(prev => {
        const newFilters = {
          ...prev,
          [filterType]: prev[filterType].filter(item => item !== value)
        }
        return newFilters
      })
    }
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
            <FormControlLabel 
              control={
                <Checkbox 
                  value="black" 
                  onChange={event => toggleFilterInState(event, 'color')} 
                  checked={currentFilters.color.includes('black')}
                  />} 
              label="Czarny" 
            />
            <FormControlLabel 
              control={
                <Checkbox 
                  value="red" 
                  onChange={event => toggleFilterInState(event, 'color')} 
                  checked={currentFilters.color.includes('red')}
                />} 
              label="Czerwony" 
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="green" 
                onChange={event => toggleFilterInState(event, 'color')} 
                checked={currentFilters.color.includes('green')}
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
                    onChange={event => toggleFilterInState(event, 'length')} 
                    checked={currentFilters.length.includes('mini')}
                    />} 
                label="Mini" 
              />
              <FormControlLabel 
                control={
                  <Checkbox 
                    value="midi" 
                    onChange={event => toggleFilterInState(event, 'length')} 
                    checked={currentFilters.length.includes('midi')}
                  />} 
                label="Midi" 
              />
              <FormControlLabel 
                control={
                <Checkbox 
                  value="maxi" 
                  onChange={event => toggleFilterInState(event, 'length')} 
                  checked={currentFilters.color.includes('maxi')}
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
