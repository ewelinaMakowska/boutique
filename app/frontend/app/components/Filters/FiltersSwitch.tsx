'use client'

import { FormControlLabel, FormGroup, Switch } from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { Filter } from '../../types/FiltersTypes'

interface FiltersSwitchProps {
  filter: Filter
  changeFilterInState: (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => void
  currentFilters: Record<string, string[]>
  isBooleanFilterOn: (filterName: string) => boolean
}

const FiltersSwitch = ({ filter, changeFilterInState, isBooleanFilterOn }: FiltersSwitchProps) => {
  const filterName = Object.keys(filter)[0]
  const lang = useLang()

  return (
    <FormGroup>
      <FormControlLabel
        control={
          <Switch
            checked={isBooleanFilterOn(filterName)}
            onChange={(event) => changeFilterInState(event, filterName)}
            color="primary"
          />
        }
        label={lang.t(filterName)}
      />
    </FormGroup>
  )
}

export default FiltersSwitch
