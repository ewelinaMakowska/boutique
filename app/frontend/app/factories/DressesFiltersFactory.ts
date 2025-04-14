import Filters from '../models/Filters'
import ReqSender from '../api/reqSender'

export const getFiltersData = async () => {
  const params = {
    categoryId: '1'
  }

  try {
    const res = await ReqSender.sendGet('products/options', params)
    return res
  } catch (error) {
    console.log(error)
  }
}

export const createFilters = async () => {
  try {
    const data = await getFiltersData()
    const filters = new Filters(data.data)

    return {
      initialFiltersData: data,
      filters,
      filtersLoadingError: false,
    }
  } catch (error) {
    console.log('Nie udało się stworzyć filtrów', error)
    return {
      initialFiltersData: null,
      filters: null,
      filtersLoadingError: true,
    }
  }
}
