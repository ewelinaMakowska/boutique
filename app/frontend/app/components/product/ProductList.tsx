import Grid from '@mui/material/Grid2'
import ProductThumb from './ProductThumb'

interface ProductListProps {
  products:  Array<Record<string, any>>
}

const ProductList = ({
  products,
}: ProductListProps) => {
  return (
    <Grid size={12}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          justifyContent: 'space-between',
        }}
      >
        {products.map((p) => (
          <ProductThumb 
            key={p.id} 
            id={p.id} 
            name={p.name} 
            image={p.image} 
            price={p.price} 
            novelty={p.novelty}
          />
        ))}
      </div>
    </Grid>
  )
}

export default ProductList
