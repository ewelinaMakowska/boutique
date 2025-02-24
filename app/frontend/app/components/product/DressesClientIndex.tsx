'use-client'

import Grid from "@mui/material/Grid2"
import Pagination from '@mui/material'
import ProductThumb from "./ProductThumb"

interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
}

type DressesClientIndexProps = {
  dresses: Array<Product>,
  totalItems: number | string;
  totalPages: number | string;
  currentPage: number | string;
  pageSize: number | string;
}

const DressesClientIndex = async ({ dresses, total_items, total_pages, current_page, page_size }: DressesClientIndexProps) => {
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
          {dresses.map(p => (
            <ProductThumb 
              key={p.id}
              id={p.id}
              name={p.name}
              image={p.image}
              price={p.price}
            />
          ))}
        </div>
      </Grid>
      <Grid size={12}>
          paginacja
      </Grid>
    </Grid>
  )
}

export default DressesClientIndex