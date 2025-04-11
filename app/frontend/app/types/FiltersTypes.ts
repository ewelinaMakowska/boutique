export interface FiltersConfigItem {
  uiHandler: 'checkboxes' | 'switch'
  available: string[]
  default: string
}

export interface Filter {
  [key: string]: {
    available: Array<string>
    uiHandler: string
    default: string
  }
}

export type CurrentFilters = Record<string, string[]>

export interface dbFilterObj {
  id: string | number
  createdAt: string
  updatedAt: string
  name: string
  possibleValues: Array<string | boolean>
  handler: string
}

export interface initialFiltersData {
  availableFilters: Array<dbFilterObj>
}

export interface IFiltersClass {
  availableFilters: string[]
  filtersConfig: Filter

  readonly allFiltersNames: string[]
  readonly filtersUiBase: Filter

  validateFilter(value: string, filterKind: string): string | null
}
