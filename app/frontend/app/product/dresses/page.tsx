import Grid from "@mui/material/Grid2"
import ProductThumb from "../../components/product/ProductThumb"

interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
}

const getDresses = async (): Promise<Product[] | null> => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/products/dresses`

    const res = await fetch(url, {
      cache: 'no-store',
    })
    if (!res.ok) return null
    const dresses: Product[] = await res.json()
    return dresses
  } catch (error) {
    console.error("Błąd pobierania sukienek:", error)
    return null
  }
}

const DressesIndex = async () => {
  const products = await getDresses()
  
  if (!products) {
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
    <Grid container spacing={2} sx={{ padding: '24px' }}>
      <Grid size={12}>
        <h1>Sukienki</h1>
      </Grid>
      <Grid size={12}>
        <div style={{ 
            display: 'flex',
            flexWrap: 'wrap',
            gap: '2rem',
            justifyContent: 'space-evenly'
          }}
        >
          {products.map(p => (
            <ProductThumb 
              key={p.id}
              id={p.id}
              name={p.name}
              description={p.description}
              image={p.image}
              price={p.price}
            />
          ))}
        </div>
      </Grid>
    </Grid>
  )
}

export default DressesIndex