import Filters from '../models/Filters'

export const getFiltersData = async () => {
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products/options`)

  const reqParams = { categoryId: '1' }
  apiUrl.search = new URLSearchParams(reqParams).toString()

  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  try {
    const res = await fetch(apiUrl.toString(), nextFetchOptions)
    const resJson = await res.json()

    return resJson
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
