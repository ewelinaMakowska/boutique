'use-client'

import { Button, IconButton, Drawer, Toolbar, Divider, FormControlLabel, FormGroup, Checkbox } from "@mui/material"
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from "react"
import { FilterAlt, Close, Inbox, Mail } from '@mui/icons-material'

const availableFilters = ['color', 'length']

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

  const [filters, setFilters] = useState({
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

  useEffect(() => {
    const queryParams = new URLSearchParams(searchParams)
    const newFilters = { 
      color: queryParams.getAll('color'), 
      length: queryParams.getAll('length')
    }
    setFilters(newFilters)
  }, [searchParams])
 
  const updateUrlWithFilters = (newFilters: typeof filters) => {
    const newQueryParams = new URLSearchParams(searchParams)

    newQueryParams.delete('color')
    newQueryParams.delete('length')

    newFilters.color.forEach(color => newQueryParams.append('color', color))
    newFilters.length.forEach(length => newQueryParams.append('length', length))

    router.push(`?${newQueryParams.toString()}`, { scroll: false })
  }

  const toggleColorInState = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target
    setFilters(prev => {
      const newColors = checked
      ? [...prev.color, value]
      : prev.color.filter(color => color !== value)

      const newFilters = { ...prev, color: newColors }
      updateUrlWithFilters(newFilters)
      return newFilters
    })
  }

  const toggleLengthInState = (event: React.ChangeEvent<HTMLInputElement>) => {
      const { value, checked } = event.target
      setFilters(prev => {
        const newLengths = checked
        ? [...prev.length, value]
        : prev.length.filter(length => length !== value)

        const newFilters = { ...prev, length: newLengths}
        updateUrlWithFilters(newFilters)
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
                  checked={filters.color.includes('black')}
                  />} 
              label="Czarny" 
            />
            <FormControlLabel 
              control={
                <Checkbox 
                  value="red" 
                  onChange={toggleColorInState} 
                  checked={filters.color.includes('red')}
                />} 
              label="Czerwony" 
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="green" 
                onChange={toggleColorInState} 
                checked={filters.color.includes('green')}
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
                checked={filters.length.includes('mini')}
            />
            <FormControlLabel 
              control={
              <Checkbox 
                value="midi" 
                onChange={toggleLengthInState} />} 
                label="Midi" 
                checked={filters.length.includes('midi')}
              />
            <FormControlLabel 
              control={
              <Checkbox 
                value="maxi" 
                onChange={toggleLengthInState} 
                checked={filters.length.includes('maxi')}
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
