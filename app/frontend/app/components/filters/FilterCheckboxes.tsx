'use client'

import {
  FormControlLabel,
  FormGroup,
  Checkbox,
} from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { Filter } from "../../types/FiltersTypes"

interface FiltersCheckboxesProps {
  filter: Filter
  changeFilterInState: (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => void
  currentFilters: Record<string, string[]>
}

const FiltersCheckboxes = ({
  filter,
  changeFilterInState,
  currentFilters,
}: FiltersCheckboxesProps) => {
  const filterName = Object.keys(filter)[0]
  const lang = useLang()
  
  return (
    <FormGroup>
      {filter[filterName].available.map((el, id) => {
        if (el === '') return null
        return (
          <FormControlLabel
            key={id}
            control={
              <Checkbox
                value={el}
                onChange={event => changeFilterInState(event, filterName)}
                checked={currentFilters[filterName].includes(el)}
              />
            }
            label={lang.t(el)}
          />
        )
      })}
    </FormGroup>
  )
}

export default FiltersCheckboxes