import DressesClientIndex from '../../components/product/DressesClientIndex'
import Dresses from "../../models/Dresses"

  
interface QueryParams {
  [paramName: string]: string | null
}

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
  const { page, sort } = await searchParams
  const currentPage = page ? parseInt(page) : 1
  const _sort = sort || null

  const queryParams = {
    page: currentPage,
    sort: _sort
  }

  const response = await getDresses(queryParams)
  console.log('server fetch response', response)
  const dresses : Dresses = response?.data || null
  const totalItems = response.hasOwnProperty('pagination') ? response.pagination.totalItems : null
  const pageSize = response.hasOwnProperty('pagination') ? response.pagination.pageSize : null
  const totalPages = response.hasOwnProperty('pagination') ? response.pagination.totalPages : null

  return (
    <DressesClientIndex
      dresses={dresses}
      currentPage={currentPage}
      totalItems={totalItems}
      totalPages={totalPages}
      pageSize={pageSize}
    />
  )
}
