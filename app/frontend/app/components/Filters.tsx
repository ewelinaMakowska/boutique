'use client'

import {
  Button,
  IconButton,
  Drawer,
  Divider,
  FormControlLabel,
  FormGroup,
  Checkbox,
  Switch,
} from '@mui/material'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { FilterAlt, Close } from '@mui/icons-material'
import { areParamsChanged } from '../utils/validations'
import { useLang } from '../contexts/LangContext'

interface FiltersConfigItem {
  uiHandler: 'checkboxes' | 'switch'
  available: string[]
}

interface FiltersProps {
  availableFilters: string[]
  filtersConfig: Record<string, FiltersConfigItem>
}

type CurrentFilters = Record<string, string[]>

const Filters = ({ availableFilters, filtersConfig }: FiltersProps) => {
  const lang = useLang()

  const router = useRouter()
  const searchParams = useSearchParams()

  const [open, setOpen] = useState(false)

  const initFiltersObj = (): CurrentFilters => {
    const newFilters: CurrentFilters = {}
    for (const el of availableFilters) {
      newFilters[el] = searchParams.getAll(el)
    }
    return newFilters
  }

  const [currentFilters, setCurrentFilters] = useState<CurrentFilters>(
    initFiltersObj
  )

  const isBooleanFilterOn = (filterName: string): boolean => {
    const value = currentFilters[filterName]
    const isValArrEmpty = !value.length
    const containsOnlyFalse =
      value.length === 1 &&
      (value[0] === 'false' || value[0] === '')
    return !(isValArrEmpty || containsOnlyFalse)
  }

  const switchBooleanFilter = (filterName: string, checked: boolean): void => {
    const newValue = checked ? ['true'] : ['false']
    setCurrentFilters(prev => ({
      ...prev,
      [filterName]: newValue,
    }))
  }

  const validateFilter = (
    value: string,
    filterKind: string
  ): string | null => {
    return filtersConfig[filterKind].available.includes(value)
      ? value
      : null
  }

  const changeMultipleChoiceFilter = (
    event: React.ChangeEvent<HTMLInputElement>,
    filterName: string
  ): void => {
    const { value, checked } = event.target

    if (checked) {
      const newValue = validateFilter(value, filterName)
      if (newValue === null) return

      setCurrentFilters(prev => ({
        ...prev,
        [filterName]: [...prev[filterName], newValue],
      }))
    } else {
      setCurrentFilters(prev => ({
        ...prev,
        [filterName]: prev[filterName].filter(item => item !== value),
      }))
    }
  }

  const changeFilterInState = (
    event: React.ChangeEvent<HTMLInputElement>,
    filterName: string
  ): void => {
    const { uiHandler } = filtersConfig[filterName]

    if (uiHandler === 'checkboxes') {
      changeMultipleChoiceFilter(event, filterName)
    } else if (uiHandler === 'switch') {
      switchBooleanFilter(filterName, event.target.checked)
    }
  }

  const toggleDrawer = (value?: boolean): void => {
    setOpen(value ?? !open)
  }

  const updateUrlWithFilters = (newFilters: CurrentFilters): void => {
    const newQueryParams = new URLSearchParams(searchParams)

    for (const el of availableFilters) {
      newQueryParams.delete(el)

      newFilters[el].forEach(elem => {
        newQueryParams.append(el, elem)
      })
    }

    router.push(`?${newQueryParams.toString()}`, { scroll: false })
  }

  useEffect(() => {
    const newFilters: CurrentFilters = {}
    for (const el of availableFilters) {
      newFilters[el] = searchParams.getAll(el)
    }

    if (areParamsChanged(currentFilters, newFilters)) {
      setCurrentFilters(newFilters)
    }
  }, [searchParams])

  useEffect(() => {
    updateUrlWithFilters(currentFilters)
  }, [currentFilters])

  console.log('lang', lang)

  return (
    <div>
      <Button
        onClick={() => toggleDrawer()}
        variant="outlined"
        size="large"
        startIcon={<FilterAlt className="filters-btn__icon" />}
        className="filters-btn"
      >
        Filtry
      </Button>

      <Drawer open={open} onClose={() => toggleDrawer(false)} className="filters-drawer">
        <IconButton
          aria-label="close"
          onClick={() => toggleDrawer(false)}
          className="filters-drawer__close-btn"
        >
          <Close />
        </IconButton>

        <Divider />
        <h3>Filtry</h3>
        <Divider />

        {Object.entries(filtersConfig).map(([configKey, configValue], i) => {
          if (configValue.uiHandler === 'checkboxes') {
            return (
              <div className="filters-drawer__section" key={i}>
                <h4>{lang.t(configKey, true)}</h4>
                <FormGroup>
                  {configValue.available.map((el, id) => {
                    if (el === '') return null
                    return (
                      <FormControlLabel
                        key={id}
                        control={
                          <Checkbox
                            value={el}
                            onChange={event => changeFilterInState(event, configKey)}
                            checked={currentFilters[configKey].includes(el)}
                          />
                        }
                        label={lang.t(el)}
                      />
                    )}
                  )}
                </FormGroup>
              </div>
            )
          }

          if (configValue.uiHandler === 'switch') {
            return (
              <div className="filters-drawer__section" key={i}>
                <h4>{lang.t(configKey, true)}</h4>
                <FormGroup>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={isBooleanFilterOn(configKey)}
                        onChange={event => changeFilterInState(event, configKey)}
                        color="primary"
                      />
                    }
                    label={lang.t(configKey)}
                  />
                </FormGroup>
              </div>
            )
          }

          return null
        })}

        <Divider />
      </Drawer>
    </div>
  )
}

export default Filters
