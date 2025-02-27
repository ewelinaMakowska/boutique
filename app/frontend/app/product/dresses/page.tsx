import DressesClientIndex from '../../components/product/DressesClientIndex'
import { Dresses } from '../../models/Dresses'

const getDresses = async (page: number | string = 1) => {
  const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL}/api/products`)
  const queryParams = new URLSearchParams({
    page: String(page),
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
  const { page } = await searchParams
  const currentPage = page ? parseInt(page) : 1

  const response = await getDresses(currentPage)

  if (!response || !response.data) {
    return <div>Brak danych o sukienkach.</div>
  }

  const dresses : Dresses = response.data

  return (
    <DressesClientIndex
      dresses={dresses}
      total_items={response.pagination.totalItems}
      total_pages={response.pagination.totalPages}
      current_page={currentPage}
      page_size={response.pagination.pageSize}
    />
  )
}
