import Filters from '../models/Filters'
import ReqSender from '../api/reqSender'

export const getFiltersData = async (categoryId: string) => {
  const params = {
    categoryId
  }

  try {
    const res = await ReqSender.sendGet('products/options', params)
    return res
  } catch (error) {}
}

export const createFilters = async (categoryId: string) => {
  try {
    const data = await getFiltersData(categoryId)
    if (!data) return {
      initialFiltersData: null,
      filters: null,
      filtersLoadingError: true,
    }
    const filters = new Filters(data.data)

    return {
      initialFiltersData: data,
      filters,
      filtersLoadingError: false,
    }
  } catch (error) {
    return {
      initialFiltersData: null,
      filters: null,
      filtersLoadingError: true,
    }
  }
}