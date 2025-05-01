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
    <Grid 
      container 
      spacing={4}
      style={{ 
          width: '100%',
          marginTop: '20px' 
        }}
    >
      {products.map((p) => (
        <Grid 
          key={p.id} 
          size={{
            xs: 12, 
            sm: 6, 
            md: 4, 
            lg: 3,
          }}
        >
          <ProductThumb 
            id={p.id} 
            categoryId={p.categoryId}
            name={p.name} 
            image={p.image} 
            price={p.price} 
            novelty={p.novelty}
            emptyStocks={p.emptyStocks}
          />
      </Grid>
    ))}
  </Grid>
  )
}

export default ProductList
