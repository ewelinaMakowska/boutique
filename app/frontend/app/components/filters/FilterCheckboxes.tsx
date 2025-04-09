'use client'

import {
  FormControlLabel,
  FormGroup,
  Checkbox,
} from '@mui/material'

interface Filter {
  [key: string]: {
    available: Array<string>,
    uiHandler: string,
    default: string
  } 
}

interface FiltersCheckboxesProps {
  filter: Filter
  changeFilterInState: (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => void
  currentFilters: Record<string, string[]>
  lang: any
}

const FiltersCheckboxes = ({
  filter,
  changeFilterInState,
  currentFilters,
  lang,
}: FiltersCheckboxesProps) => {
  const filterName = Object.keys(filter)[0]
  return (
    <div className="filters-drawer__section">
      <h4>{lang.t(filterName, true)}</h4>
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
    </div>
  )
}

export default FiltersCheckboxes