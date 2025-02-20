import { notFound } from "next/navigation"
import Grid from "@mui/material/Grid2"

interface Product {
  id: string
  name: string
  price: number
}

const getDresses = async (): Promise<any | null> => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/products/dresses`

    const res = await fetch(url, {
      //next: { revalidate: 86400 },
      cache: 'no-store',
    })
    if (!res.ok) return null
    const dresses = await res.json()
    console.log('DRESSES', dresses)
    return dresses
  } catch (error) {
    console.error("Błąd pobierania sukienek:", error)
    return null
  }
}

const DressesIndex = async () => {
  const products = await getDresses()
  console.log("Products:", products)

  if (!products || products.length === 0) {
    return notFound()
  }

  return (
    <Grid 
      container 
      spacing={2}
      sx={{
        padding: '24px'
      }}
    >
      <Grid size={12}>
        <h1>Sukienki</h1>
      </Grid>
      <Grid size={12}>
        sukienki
      </Grid>
    </Grid>
  )
}

export default DressesIndex
