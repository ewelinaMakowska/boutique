'use client'

import {
  Button,
  IconButton,
  Drawer,
  Divider,
} from '@mui/material'
import { FilterAlt, Close } from '@mui/icons-material'
import FiltersCheckboxes from './FilterCheckboxes'
import FiltersSwitch from './FiltersSwitch'
import { Filter } from '../../types/FiltersTypes'

interface FiltersViewProps {
  filtersConfig: Filter | null
  loadingError: boolean

  open: boolean
  toggleDrawer: (value?: boolean) => void
  currentFilters: Record<string, string[]>
  changeFilterInState: (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => void
  isBooleanFilterOn: (filterName: string) => boolean
}

const FiltersView = ({
  filtersConfig,
  loadingError,

  open,
  toggleDrawer,
  currentFilters,
  changeFilterInState,
  isBooleanFilterOn,
}: FiltersViewProps) => {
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

      <Drawer 
        open={open} 
        onClose={() => toggleDrawer(false)} 
        className="filters-drawer"
      >
        <IconButton
          aria-label="close"
          onClick={() => toggleDrawer(false)}
          className="filters-drawer__close-btn"
        >
          <Close 
            fontSize="small" 
          />
        </IconButton>

        <Divider />
        <h3>Filtry</h3>
        <Divider />

        {loadingError ? (
          <p 
            style={{ padding: '1rem', textAlign: 'center' }}
          >
            Nie udało się załadować filtrów. Spróbuj ponownie, odświeżając stronę.
          </p>
        ) : (
          filtersConfig &&
          Object.entries(filtersConfig).map(([configKey, configValue], i) => {
            if (configValue.uiHandler === 'checkboxes') {
              return (
                <FiltersCheckboxes
                  key={i}
                  filter={{ [configKey]: configValue }}
                  changeFilterInState={changeFilterInState}
                  currentFilters={currentFilters}
                />
              )
            }

            if (configValue.uiHandler === 'switch') {
              return (
                <FiltersSwitch
                  key={i}
                  isBooleanFilterOn={isBooleanFilterOn}
                  filter={{ [configKey]: configValue }}
                  changeFilterInState={changeFilterInState}
                  currentFilters={currentFilters}
                />
              )
            }

            return null
          })
        )}

        <Divider />
      </Drawer>
    </div>
  )
}

export default FiltersView
