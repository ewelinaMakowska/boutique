import DressesClientIndex from '../../components/product/DressesClientIndex'
import { redirect } from 'next/navigation'
import { validateAllParams, makeParamsUsableInUrl } from '../../utils/validations'

interface QueryParams {
  [paramName: string]: string | null
}

const filters = []
const availableQueryParams = ['page', 'sort', ...filters]

const paramsConfig = {
  page: {
    default: '1',
  },
  sort: {
    default: '',
    available: ['', 'price_asc', 'price_desc', 'old_first', "new_first"]
  },
/*   color: {
    default: '',
    available: ['', 'black', 'green', 'red'],
  },
  length: {
    default: '',
    available: ['', 'midi', 'maxi', 'mini']
  } */
}

const availableFiltersIds = []


const getDressesOptions = async () => {
  console.log('load dresses options')
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products/options`)

  const reqParams = { categoryId: '1'}
  apiUrl.search = new URLSearchParams(reqParams).toString()
  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  try {
    const res = await fetch(apiUrl.toString(), nextFetchOptions)

    const resJson = await res.json()
    console.log('opcje', resJson)
    return resJson

  } catch (error)  {
    console.error("Błąd pobierania opcji sukienek:", error)
    return error
  }
}

const getFiltersInfo = async () => {
  console.log('load filters info')
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/filters`)

  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  try {
    const res = await fetch(apiUrl.toString(), nextFetchOptions)

    const resJson = await res.json()
    console.log('filtry', resJson)
    return resJson

  } catch (error)  {
    console.error("Błąd pobierania informacji o filtrach", error)
    //trzeba obsłużyć niewczytanie filtrów
    return error
  }
}

const getDresses = async (params: QueryParams) => {
  console.log('SERVER FETCH PRODUCTS')
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)

  const reqParams = {...params}
  reqParams.category_id = '1'
  reqParams.limit = '12'
  if (!reqParams.sort) reqParams.sort = ''
  if (!reqParams.page) reqParams.page = '1'

  console.log('reqParams', reqParams)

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

export default async function DressesPage({ searchParams }) {
  //get url query params
  const initialQueryParams = await searchParams

  //get available Product Options from db
  const opts = await getDressesOptions()
  console.log('opts', opts)

  //extract data about filters from Product Options
  const filtersFromDB = opts.data?.availableFilters.map(el => {
    filters.push(el.name)

    const possibleValues = opts.data[el.name]
    const obj = {
      [el.name]: {
        default: '',
        available: possibleValues ? ['', ...JSON.parse(possibleValues)] : ['']
      }
    }
    paramsConfig[el.name] = {
      default: '',
      available: possibleValues ? ['', ...JSON.parse(possibleValues)] : ['']
    }
    return obj
  })

  console.log('params obj', paramsConfig)

  //validate url params
/*   const { result, params } = validateAllParams(initialQueryParams, availableQueryParams, paramsConfig)
  if (!result) {
    const paramsString = makeParamsUsableInUrl(params)
    redirect(`?${paramsString.toString()}`)
  } */

  //get data about dresses
  const initialResponse = await getDresses(initialQueryParams)
  console.log('server fetch response', initialResponse.pagination)

  return (
    <DressesClientIndex
      initialResponse={initialResponse}
    />
  )
}
