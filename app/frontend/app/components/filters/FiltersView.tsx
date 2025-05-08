'use client'

import { Button, IconButton, Drawer, Divider, useMediaQuery, useTheme } from '@mui/material'
import { FilterAlt, Close } from '@mui/icons-material'
import FiltersCheckboxes from './FilterCheckboxes'
import FiltersSwitch from './FiltersSwitch'
import { Filter } from '../../types/FiltersTypes'
import { useLang } from '../../contexts/LangContext'
import styles from './Filters.module.scss'

interface FiltersViewProps {
  filtersConfig: Filter | null
  loadingError: boolean
  open: boolean
  toggleDrawer: (value?: boolean) => void
  currentFilters: Record<string, string[]>
  changeFilterInState: (event: React.ChangeEvent<HTMLInputElement>, filterName: string) => void
  isBooleanFilterOn: (filterName: string) => boolean
  resetFilters: () => void
  anyFiltersOn: boolean
}

const FiltersView = ({
  filtersConfig,
  loadingError,
  open,
  toggleDrawer,
  currentFilters,
  changeFilterInState,
  isBooleanFilterOn,
  resetFilters,
  anyFiltersOn,
}: FiltersViewProps) => {
  const lang = useLang()
  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'))

  const btnClasses = isSmallScreen 
    ? [styles['filters-btn'], styles['filters-btn--mobile']].join(' ')
    : [styles['filters-btn']].join(' ')
    
  const btnWrapperClasses = isSmallScreen 
  ? [styles['filters-btn__wrapper-mobile']].join(' ')
  : [].join(' ')

  return (
    <div className={btnWrapperClasses}>
      <Button
        onClick={() => toggleDrawer()}
        variant="outlined"
        size="large"
        startIcon={<FilterAlt className={styles['filters-btn__icon']} />}
        className={btnClasses}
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
          <Close fontSize="small" />
        </IconButton>

        <Divider />
        <h3 className="text-lg font-semibold p-4">
          Filtry
        </h3>
        <Divider />

        <Button
          onClick={resetFilters}
          variant="outlined"
          size="small"
          sx={{
            marginTop: '20px',
          }}
          disabled={!anyFiltersOn}
        >
          Zresetuj filtry
        </Button>

        <div style={{ marginBottom: '20px' }}>
          {loadingError ? (
            <p style={{ padding: '1rem', textAlign: 'center' }}>
              Nie udało się załadować filtrów. Spróbuj ponownie, odświeżając stronę.
            </p>
          ) : (
            filtersConfig &&
            Object.entries(filtersConfig).map(([configKey, configValue], i) => (
              <div key={i} className={styles['filters-drawer__section']}>
                <h4 style={{ marginBottom: '10px' }}>
                  {lang.t(configKey, true)}
                </h4>

                {configValue.uiHandler === 'checkboxes' && (
                  <FiltersCheckboxes
                    filter={{ [configKey]: configValue }}
                    changeFilterInState={changeFilterInState}
                    currentFilters={currentFilters}
                  />
                )}

                {configValue.uiHandler === 'switch' && (
                  <FiltersSwitch
                    isBooleanFilterOn={isBooleanFilterOn}
                    filter={{ [configKey]: configValue }}
                    changeFilterInState={changeFilterInState}
                    currentFilters={currentFilters}
                  />
                )}
              </div>
            ))
          )}
        </div>
      </Drawer>
    </div>
  )
}

export default FiltersView
