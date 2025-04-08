import DressesClientIndex from '../../components/product/DressesClientIndex'
import { redirect } from 'next/navigation'
import { validateAllParams, makeParamsUsableInUrl } from '../../utils/validations'
import Filters from '../../models/Filters'

interface QueryParams {
  [paramName: string]: string | null
}

const getDressesOptions = async () => {
  console.log('load dresses options')
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products/options`)

  const reqParams = { categoryId: '1' }
  apiUrl.search = new URLSearchParams(reqParams).toString()

  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  try {
    const res = await fetch(apiUrl.toString(), nextFetchOptions)
    const resJson = await res.json()
    console.log('dresses options:', resJson)
    return resJson
  } catch (error) {
    console.error("Błąd pobierania opcji sukienek:", error)
    return error
  }
}

const getDresses = async (params: QueryParams) => {
  console.log('SERVER FETCH PRODUCTS')
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)

  const reqParams = { ...params }
  reqParams.category_id = '1'
  reqParams.limit = '12'
  if (!reqParams.sort) reqParams.sort = ''
  if (!reqParams.page) reqParams.page = '1'

  apiUrl.search = new URLSearchParams(reqParams).toString()

  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  try {
    const res = await fetch(apiUrl.toString(), nextFetchOptions)
    const resJson = await res.json()
    return resJson
  } catch (error) {
    console.error("Błąd pobierania sukienek:", error)
    return null
  }
}

export default async function DressesPage({ searchParams }: { searchParams: Promise<QueryParams> }) {
  const initialQueryParams: QueryParams = await searchParams

  // get available filters from DB
  const opts = await getDressesOptions()
  const filtersObj = new Filters(opts.data)
  const filtersNames: string[] = filtersObj.allFiltersNames //nazwy filtrów

  const paramsConfig: { [paramName: string]: { default: string, available?: string[] } } = {
    page: {
      default: '1',
    },
    sort: {
      default: '',
      available: ['', 'price_asc', 'price_desc', 'old_first', 'new_first'],
    },
  }
  const filtersConfig = filtersObj.filtersUiBase

  // extract dynamic filters from options - create paramsConfig
  for (const el of opts.data?.availableFilters) {
    const rawPossibleValues = opts.data[el.name]

    console.log('rawPossibleValues', rawPossibleValues)

    if (rawPossibleValues === 'boolean') {
      paramsConfig[el.name] = {
        default: '',
        available: ['', 'true', 'false'],
      }
    } else if (Array.isArray(JSON.parse(rawPossibleValues))) {
      const possibleValues = JSON.parse(opts.data[el.name]).map((elem: string) => elem.replace(/"/g, ''))
      paramsConfig[el.name] = {
        default: '',
        available: ['', ...possibleValues],
      }
    }
  }

  const availableQueryParams = ['page', 'sort', ...filtersNames]

  // validate params
  const { result, params }: { result: boolean, params: QueryParams } = validateAllParams(initialQueryParams, availableQueryParams, paramsConfig)

  if (!result) {
    const paramsString = makeParamsUsableInUrl(params) 
    redirect(`?${paramsString.toString()}`)
  }

  const initialResponse = await getDresses(initialQueryParams)

  return (
    <DressesClientIndex 
      initialResponse={initialResponse} 
      availableFilters={filtersNames}
      filtersConfig={filtersConfig}
    />
  )
}