type dbFilterObj = {
  id: string | number,
  createdAt: any,
  updatedAt: any,
  name: string,
  possibleValues: Array<any>,
  handler: string
}

type initialData = {
  availableFilters: Array<dbFilterObj>
}

export default class Filters {
  availableFilters = [] //tablica nazw wszystkich dostępnych filtrów
  filtersConfig = {} //obiekt na podstawie którego można wyrenderować UI filtrów
  stateObj = {}

  constructor (dataFromDb: initialData) { //.data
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

  updateStateObjByFiltersFromUrl (searchParams) {
    for (const el of availableFilters) {
      this.stateObj = searchParams.getAll(el)
    }
  }

  validateFilter () {
    //walidacja filtra - jeżeli udana zwraca filtr, jeżeli nie zwraca null
  }
}