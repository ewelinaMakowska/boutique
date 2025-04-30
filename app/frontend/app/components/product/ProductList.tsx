import Grid from '@mui/material/Grid2'
import ProductThumb from './ProductThumb'
import { ProductPatternInterface } from '../../models/ProductPattern'

interface ProductListProps {
  products: Array<ProductPatternInterface>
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
            emptyStocks={p.emptyStocks}
          />
        ))}
      </div>
    </Grid>
  )
}

export default ProductList
