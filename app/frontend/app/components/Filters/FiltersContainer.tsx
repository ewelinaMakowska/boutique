'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { areObjectsDifferent } from '../../utils/common'
import FiltersView from './FiltersView'
import { CurrentFilters, IFiltersClass, Filter, initialFiltersData } from '../../types/FiltersTypes'
import Filters from '../../models/Filters'

interface FiltersProps {
  filtersData: initialFiltersData | null
  loadingError: boolean
}

const FiltersContainer = ({ filtersData, loadingError }: FiltersProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [open, setOpen] = useState(false)

  let filters: IFiltersClass | null = null
  if (filtersData) { filters = new Filters(filtersData) }

  const availableFilters: Array<string> = filters ? filters.allFiltersNames : []
  const filtersConfig: Filter = filters ? filters.filtersUiBase : {}

  const initFiltersObj = (): CurrentFilters => {
    const newFilters: CurrentFilters = {}
    for (const el of availableFilters) {
      newFilters[el] = searchParams.getAll(el)
    }
    return newFilters
  }

  const [currentFilters, setCurrentFilters] = useState<CurrentFilters>(initFiltersObj)

  const toggleDrawer = (value?: boolean) => setOpen(value ?? !open)

  const buildFiltersObjFromUrl = () => {
    const oldFilters: CurrentFilters = {} as CurrentFilters
    for (const el of availableFilters) {
      oldFilters[el] = searchParams.getAll(el)
    }
    return oldFilters
  }

  const updateUrlWithFilters = (newFilters: CurrentFilters) => {
    const oldFilters = buildFiltersObjFromUrl()

    const newQueryParams = new URLSearchParams(searchParams)
    for (const el of availableFilters) {
      newQueryParams.delete(el)
      newFilters[el].forEach((elem) => newQueryParams.append(el, elem))
    }

    if (areObjectsDifferent(oldFilters, newFilters)) {
      newQueryParams.set('page', '1')
      router.push(`?${newQueryParams.toString()}`, { scroll: false })
    }
  }

  useEffect(() => {
    const newFilters: CurrentFilters = {}
    for (const el of availableFilters) {
      newFilters[el] = searchParams.getAll(el)
    }
    if (areObjectsDifferent(currentFilters, newFilters)) {
      setCurrentFilters(newFilters)
    }
  }, [searchParams])

  useEffect(() => {
    updateUrlWithFilters(currentFilters)
  }, [currentFilters])

  const resetFilters = () => {
    const newFilters = {}
    for (const el of availableFilters) {
      newFilters[el] = []
    }
    setCurrentFilters(newFilters)
  }

  const anyFiltersOn = (): boolean =>
    !Object.values(currentFilters).every((item) => Array.isArray(item) && item.length === 0)

  const isBooleanFilterOn = (filterName: string): boolean => {
    const value = currentFilters[filterName]
    const isValArrEmpty = !value.length
    const containsOnlyFalse = value.length === 1 && (value[0] === 'false' || value[0] === '')
    return !(isValArrEmpty || containsOnlyFalse)
  }

  const switchBooleanFilter = (filterName: string, checked: boolean): void => {
    const newValue = checked ? ['true'] : ['false']
    setCurrentFilters((prev) => ({ ...prev, [filterName]: newValue }))
  }

  const changeMultipleChoiceFilter = (
    event: React.ChangeEvent<HTMLInputElement>,
    filterName: string
  ): void => {
    const { value, checked } = event.target
    if (checked) {
      const newValue = filters.validateFilter(value, filterName)
      if (newValue === null) return
      setCurrentFilters((prev) => ({
        ...prev,
        [filterName]: [...prev[filterName], newValue!],
      }))
    } else {
      setCurrentFilters((prev) => ({
        ...prev,
        [filterName]: prev[filterName].filter((item) => item !== value),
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

  const anyFiltersOnRes = anyFiltersOn()

  return (
    <FiltersView
      filtersConfig={filtersConfig}
      loadingError={loadingError}
      open={open}
      toggleDrawer={toggleDrawer}
      currentFilters={currentFilters}
      changeFilterInState={changeFilterInState}
      isBooleanFilterOn={isBooleanFilterOn}
      resetFilters={resetFilters}
      anyFiltersOn={anyFiltersOnRes}
    />
  )
}

export default FiltersContainer
