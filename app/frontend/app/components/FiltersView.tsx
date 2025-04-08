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
import { FilterAlt, Close } from '@mui/icons-material'

interface FiltersConfigItem {
  uiHandler: 'checkboxes' | 'switch'
  available: string[]
}

interface FiltersViewProps {
  open: boolean
  toggleDrawer: (value?: boolean) => void
  lang: any
  filtersConfig: Record<string, FiltersConfigItem>
  currentFilters: Record<string, string[]>
  changeFilterInState: (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => void
  isBooleanFilterOn: (filterName: string) => boolean
}

const FiltersView = ({
  open,
  toggleDrawer,
  lang,
  filtersConfig,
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
                    )
                  })}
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

export default FiltersView