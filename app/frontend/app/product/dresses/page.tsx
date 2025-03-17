import DressesClientIndex from '../../components/product/DressesClientIndex'
import { redirect } from 'next/navigation';

interface QueryParams {
  [paramName: string]: string | null
}

const availableQueryParams = ['page', 'sort', 'color', 'length']
const paramsConfig = {
  page: {
    default: '1',
    available: ['1', '2', '3', '4', '5', '6', '7']
  },
  sort: {
    default: '',
    available: ['', 'price_asc', 'price_desc', 'old_first', "new_first"]
  },
  color: {
    default: '',
    available: ['', 'black', 'green', 'red'],
  },
  length: {
    default: '',
    available: ['', 'midi', 'maxi', 'mini']
  }
}

const validateParam = (paramKind: string, paramValue: any) => {
  return paramsConfig[paramKind].available.includes(paramValue) ? paramValue : paramsConfig[paramKind].default 
}

const areParamsChanged = (prevQueryParams, nextQueryParams) : boolean => {
  for (const k of Object.keys(prevQueryParams)) {
    if (prevQueryParams[k] !== nextQueryParams[k]) return true
  }
  return false
}

const validateAllParams = params => {
  const validatedQueryParams = {}
  for (const entry of Object.entries(params)) validatedQueryParams[entry[0]] = validateParam(entry[0], entry[1])
  
  if (areParamsChanged(params, validatedQueryParams)) {
    const _validatedQueryParams = new URLSearchParams(validatedQueryParams).toString()
    return {
      result: false,
      params: _validatedQueryParams
    }
  }

  console.log('params', params)
  console.log('params', new URLSearchParams(params))

  return {
    result: true,
    params: new URLSearchParams(params).toString()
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
    if (!res.ok) return null

    const resJson = await res.json()
    return resJson
  } catch (error) {
    console.error("Błąd pobierania sukienek:", error)
    return null
  }
}

export default async function DressesPage({ searchParams }) {
  const initialQueryParams = await searchParams
  console.log('initialQueryParams', initialQueryParams)
  const { result, params } = validateAllParams(initialQueryParams)
  if (!result) redirect(`?${params.toString()}`)

  const initialResponse = await getDresses(initialQueryParams)
  console.log('server fetch response', initialResponse.pagination)

  return (
    <DressesClientIndex
      initialResponse={initialResponse}
    />
  )
}
