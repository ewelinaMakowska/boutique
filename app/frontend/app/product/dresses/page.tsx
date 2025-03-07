import DressesClientIndex from '../../components/product/DressesClientIndex'
import Dresses from "../../models/Dresses"

interface QueryParams {
  page: string | number,
  sort: string | null
}

const getDresses = async (params: QueryParams) => {
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)
  const queryParams = new URLSearchParams({
    page: params.page.toString(),
    sort: params.sort,
    category_id: "1",
    limit: "12",
  })
  const nextFetchOptions = {
    next: { revalidate: 60 },
  }

  apiUrl.search = queryParams.toString()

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
  const dresses : Dresses = response?.data || null

  return (
    <DressesClientIndex
      dresses={dresses}
      totalItems={response.pagination.totalItems}
      totalPages={response.pagination.totalPages}
      currentPage={currentPage}
      pageSize={response.pagination.pageSize}
    />
  )
}
