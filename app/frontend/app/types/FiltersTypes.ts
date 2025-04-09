export interface FiltersConfigItem {
  uiHandler: 'checkboxes' | 'switch'
  available: string[]
  default: string
}

export type CurrentFilters = Record<string, string[]>

export interface dbFilterObj {
  id: string | number,
  createdAt: any,
  updatedAt: any,
  name: string,
  possibleValues: Array<any>,
  handler: string
}

export interface initialFiltersData {
  availableFilters: Array<dbFilterObj>
}

export interface Filter {
  [key: string]: {
    available: Array<string>,
    uiHandler: string,
    default: string
  } 
}