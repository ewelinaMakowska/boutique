'use-client'

import { Button, IconButton, Drawer, Divider, FormControlLabel, FormGroup, Checkbox, Switch } from "@mui/material"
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
    for (let el of availableFilters) { 
      newFilters[el] = searchParams.getAll(el) 
    }
    return newFilters
  }

  const [currentFilters, setCurrentFilters] = useState(initFiltersObj)

  const isBooleanFilterOn = filterName => {
    const isValArrEmpty = !currentFilters[filterName].length
    const containsOnlyFalse = (currentFilters[filterName].length === 1) && ((currentFilters[filterName][0] === 'false') || currentFilters[filterName][0] === '')
    if (isValArrEmpty || containsOnlyFalse) return false
    return true
  }

  const switchBooleanFilter = (filterName, checked) => {
    console.log('switchBooleanFilter', filterName, checked)

    const newValue = checked ? ['true'] : ['false']

    setCurrentFilters(prev => {
      const newFilters = { 
        ...prev,
        [filterName]: newValue
      }
      return newFilters
    })
  }

  const changeMultipleChoiceFilter = (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => {
    console.log('changeMultipleChoiceFilter')
    const { value, checked } = event.target

    if (checked) {
      const newValue = validateFilter(value, filterName)
      if (newValue === null) return

      setCurrentFilters(prev => {
        const newFilters = { 
          ...prev,
          [filterName]: [...prev[filterName], newValue]
        }
        return newFilters
      })
    } else {
      setCurrentFilters(prev => {
        const newFilters = {
          ...prev,
          [filterName]: prev[filterName].filter(item => item !== value)
        }
        return newFilters
      })
    }
  }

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

    //url is validated in main component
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
    updateUrlWithFilters(currentFilters)
  }, [currentFilters])
 
  const updateUrlWithFilters = (newFilters: typeof currentFilters) => {
    const newQueryParams = new URLSearchParams(searchParams)

    for (let el of availableFilters) {
      //delete old filters from url 
      newQueryParams.delete(el) 
      
      //take new state (currentFilters) and add them to url
      newFilters[el].forEach(elem => newQueryParams.append(el, elem))
      router.push(`?${newQueryParams.toString()}`, { scroll: false }) 
    }
  }

  const changeFilterInState = (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => {
   if (filtersConfig[filterName].uiHandler === 'checkboxes') {
    changeMultipleChoiceFilter(event, filterName)
   } else if (filtersConfig[filterName].uiHandler === 'switch') {
    const { checked } = event.target
    switchBooleanFilter(filterName, checked)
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
                  onChange={event => changeFilterInState(event, 'color')} 
                  checked={currentFilters.color.includes('black')}
                  />} 
              label="Czarny" 
            />
            <FormControlLabel 
              control={
                <Checkbox 
                  value="red" 
                  onChange={event => changeFilterInState(event, 'color')} 
                  checked={currentFilters.color.includes('red')}
                />} 
              label="Czerwony" 
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="green" 
                onChange={event => changeFilterInState(event, 'color')} 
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

      <div className="filters-drawer__section">
        <h4>???</h4>
        <div>
          <FormGroup>
            <FormControlLabel
              control={
                <Switch
                  checked={isBooleanFilterOn('novelty')}
                  onChange={event => changeFilterInState(event, 'novelty')} 
                  color="primary"
                />
              }
              label={'Nowość'}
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
