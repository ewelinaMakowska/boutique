import DressesClientIndex from '../../components/product/DressesClientIndex'

const getDresses = async (page: number | string = 1) => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/products/dresses?page=${page}&limit=12`
    const res = await fetch(url, {
      next: { revalidate: 60 },
    })

    if (!res.ok) return null

    const response = await res.json()
    return response
  } catch (error) {
    console.error("Błąd pobierania sukienek:", error)
    return null
  }
}

export default async function DressesPage({ searchParams }: { searchParams: { page?: string } }) {
  const currentPage = searchParams.page ? parseInt(searchParams.page, 10) : 1
  const response = await getDresses(currentPage)

  if (!response || !response.data) {
    return <div>Brak danych o sukienkach.</div>
  }

  return (
    <DressesClientIndex
      dresses={response.data}
      total_items={response.pagination.totalItems}
      total_pages={response.pagination.totalPages}
      current_page={currentPage}
      page_size={response.pagination.pageSize}
    />
  )
}
