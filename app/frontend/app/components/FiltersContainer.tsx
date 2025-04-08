'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { areParamsChanged } from '../utils/validations'
import { useLang } from '../contexts/LangContext'
import FiltersView from './FiltersView'

interface FiltersConfigItem {
  uiHandler: 'checkboxes' | 'switch'
  available: string[]
}

interface FiltersProps {
  availableFilters: string[]
  filtersConfig: Record<string, FiltersConfigItem>
  filters: any
}

type CurrentFilters = Record<string, string[]>

const FiltersContainer = ({ availableFilters, filtersConfig, filters }: FiltersProps) => {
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

  const [currentFilters, setCurrentFilters] = useState<CurrentFilters>(initFiltersObj)

  const toggleDrawer = (value?: boolean) => setOpen(value ?? !open)

  const updateUrlWithFilters = (newFilters: CurrentFilters) => {
    const newQueryParams = new URLSearchParams(searchParams)
    for (const el of availableFilters) {
      newQueryParams.delete(el)
      newFilters[el].forEach(elem => newQueryParams.append(el, elem))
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

  const isBooleanFilterOn = (filterName: string): boolean => {
    const value = currentFilters[filterName]
    const isValArrEmpty = !value.length
    const containsOnlyFalse = value.length === 1 && (value[0] === 'false' || value[0] === '')
    return !(isValArrEmpty || containsOnlyFalse)
  }

  const switchBooleanFilter = (filterName: string, checked: boolean): void => {
    const newValue = checked ? ['true'] : ['false']
    setCurrentFilters(prev => ({ ...prev, [filterName]: newValue }))
  }

  const validateFilter = (value: string, filterKind: string): string | null => {
    return filtersConfig[filterKind].available.includes(value) ? value : null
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
        [filterName]: [...prev[filterName], newValue!],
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

  return (
    <FiltersView
      open={open}
      toggleDrawer={toggleDrawer}
      lang={lang}
      filtersConfig={filtersConfig}
      currentFilters={currentFilters}
      changeFilterInState={changeFilterInState}
      isBooleanFilterOn={isBooleanFilterOn}
    />
  )
}

export default FiltersContainer
