import { initialFiltersData, IFiltersClass } from "../types/FiltersTypes"

export default class Filters implements IFiltersClass {
  availableFilters = [] //tablica nazw wszystkich dostępnych filtrów
  filtersConfig = {} //obiekt na podstawie którego można wyrenderować UI filtrów

  constructor (dataFromDb: initialFiltersData) { //.data
    for (const el of dataFromDb.availableFilters) {
      console.log('dataFromDb.availableFilters', dataFromDb.availableFilters)
      this.availableFilters.push(el.name)
  
      const rawPossibleValues = dataFromDb[el.name]
  
      console.log('rawPossibleValues', rawPossibleValues)
  
      if (rawPossibleValues === 'boolean') {
        this.filtersConfig[el.name] = {
          default: '',
          available: ['', 'true', 'false'],
          uiHandler: el.handler
        }
      } else if (Array.isArray(JSON.parse(rawPossibleValues))) {
        const possibleValues = JSON.parse(dataFromDb[el.name]).map((elem: string) => elem.replace(/"/g, ''))
        this.filtersConfig[el.name] = {
          default: '',
          available: ['', ...possibleValues],
          uiHandler: el.handler
        }
      }
    }
  }

  get allFiltersNames () {
    return this.availableFilters
  }

  get filtersUiBase () {
    return this.filtersConfig
  }

  //create current filters from url

  validateFilter (value: string, filterKind: string): string | null {
    if (!this.availableFilters.includes(filterKind)) return null
    return this.filtersConfig[filterKind].available.includes(value) ? value : null
  }
}