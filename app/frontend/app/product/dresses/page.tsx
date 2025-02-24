import Grid from "@mui/material/Grid2"
import DressesClientIndex from "../../components/product/DressesClientIndex"

interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
}

type Pagination = {
  totalItems: number | string;
  totalPages: number | string;
  currentPage: number | string;
  pageSize: number | string;
}

type Response = {
  data: Array<Product>;
  pagination: Pagination;
}

const getDresses = async () => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/products/dresses?page=1`

    const res = await fetch(url, {
      //cache: 'no-store',
      next: { revalidate: 60 }
    })
    if (!res.ok) return null
    const response: Response = await res.json()
    return response
  } catch (error) {
    console.error("Błąd pobierania sukienek:", error)
    return null
  }
}

const DressesIndex = async () => {
  const response = await getDresses()
  
  if (!response || !response.data) {
    return (
      <Grid container spacing={2} sx={{ padding: '24px' }}>
        <Grid size={12}>
          <h1>Sukienki</h1>
        </Grid>
        <Grid size={12}>
          <p>Nie znaleziono produktów.</p>
        </Grid>
      </Grid>
    )
  }

  return (
    <DressesClientIndex 
      dresses={response.data}
      total_items={response.pagination.totalItems}
      total_pages={response.pagination.totalPages}
      current_page={response.pagination.currentPage}
      page_size={response.pagination.pageSize}
    />
  )
}

export default DressesIndex