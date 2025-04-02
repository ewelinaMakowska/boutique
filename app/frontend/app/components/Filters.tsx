'use-client'

import { Button, IconButton, Drawer, Divider, FormControlLabel, FormGroup, Checkbox } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from "react"
import { FilterAlt, Close } from '@mui/icons-material'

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

  const [currentFilters, setCurrentFilters] = useState({
    color: [] as Array<string>,
    length: [] as Array<string>
  })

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
/*   useEffect(() => {
    const queryParams = new URLSearchParams(searchParams)
    console.log(queryParams.getAll('color'))

    const newColorFilters = queryParams.getAll('color').filter(item => item === validateFilter(item, 'color'))
    const newLengthFilters = queryParams.getAll('length').filter(item => item === validateFilter(item, 'length'))

    const newFilters = { 
      color: newColorFilters,
      length: newLengthFilters
    }
    setCurrentFilters(newFilters)
  }, [searchParams]) */

  //read filters state and apply to url
/*   useEffect(() => {
    updateUrlWithFilters(currentFilters)
  }, [currentFilters]) */
 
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

  const toggleColorInState = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target
    console.log(`toggleColorInState, value: ${value}; checked: ${checked}`)
    console.log('current state', currentFilters.color)

    if (checked) {
      const newValue = validateFilter(value, 'color')
      if (newValue === null) return

      setCurrentFilters(prev => {
        const newFilters = { 
          ...prev,
          color: [...prev.color, newValue]
        }
        return newFilters
      })
    } else {
      setCurrentFilters(prev => {
        const newFilters = {
          ...prev,
          color: prev.color.filter(color => color !== value)
        }
        return newFilters
      })
    }
  }

  const toggleLengthInState = (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value, checked } = event.target
      setCurrentFilters(prev => {
        const newLengths = checked
        ? [...prev.length, value]
        : prev.length.filter(length => length !== value)

        const validatedNewLengths = newLengths.filter(item => validateFilter(item, 'length') === item)

        const newFilters = { ...prev, length: validatedNewLengths}
        return newFilters
      })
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
                  onChange={toggleColorInState} 
                  checked={currentFilters.color.includes('black')}
                  />} 
              label="Czarny" 
            />
            <FormControlLabel 
              control={
                <Checkbox 
                  value="red" 
                  onChange={toggleColorInState} 
                  checked={currentFilters.color.includes('red')}
                />} 
              label="Czerwony" 
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="green" 
                onChange={toggleColorInState} 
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
                onChange={toggleLengthInState} />} 
                label="Mini" 
                checked={currentFilters.length.includes('mini')}
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="midi" 
                onChange={toggleLengthInState} />} 
                label="Midi" 
                checked={currentFilters.length.includes('midi')}
              />
            <FormControlLabel 
              control={
              <Checkbox 
                value="maxi" 
                onChange={toggleLengthInState} 
                checked={currentFilters.length.includes('maxi')}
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
