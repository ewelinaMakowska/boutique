'use client'

import {
  FormControlLabel,
  FormGroup,
  Switch
} from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { Filter } from "../../types/FiltersTypes"

interface FiltersSwitchProps {
  filter: Filter
  changeFilterInState: (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => void
  currentFilters: Record<string, string[]>
  isBooleanFilterOn: Function
}

const FiltersSwitch = ({
  filter,
  changeFilterInState,
  isBooleanFilterOn
}: FiltersSwitchProps) => {
  const filterName = Object.keys(filter)[0]
  const lang = useLang()

  return (
    <div className="filters-drawer__section">
      <h4>{lang.t(filterName, true)}</h4>
      <FormGroup>
        <FormControlLabel
          control={
            <Switch
              checked={isBooleanFilterOn(filterName)}
              onChange={event => changeFilterInState(event, filterName)}
              color="primary"
            />
          }
          label={lang.t(filterName)}
        />
      </FormGroup>
    </div>
  )
}

export default FiltersSwitch