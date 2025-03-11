import DressesClientIndex from '../../components/product/DressesClientIndex'
import Dresses from "../../models/Dresses"

  
interface QueryParams {
  [paramName: string]: string | null
}

let loading = false
let loaded = false

const getDresses = async (params: QueryParams) => {
  console.log('SERVER FETCH PRODUCTS')
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)

  const reqParams = new URLSearchParams(params)
  reqParams.category_id = '1'
  reqParams.limit = '12'
  if (!reqParams.sort) reqParams.sort = null
  if (!reqParams.page) reqParams.page = '1'

  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  apiUrl.search = reqParams.toString()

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
  const initialResponse = await getDresses(initialQueryParams)

  console.log('server fetch response', initialResponse)

  return (
    <DressesClientIndex
      initialQueryParams={initialQueryParams}
      initialResponse={initialResponse}
    />
  )
}
