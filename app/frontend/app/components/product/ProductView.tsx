import ProductStock from "./ProductStock"
import { ToggleButtonGroup, ToggleButton } from "@mui/material"
import Grid from '@mui/material/Grid2'


interface ProductViewProps {
  productPattern: any,
  isProductPatternAvailable: boolean,
  selectedSize: string | null
  handleSizeChoice: (event: React.MouseEvent<HTMLInputElement>) => void
  stock: number | null
  isStockLoading: boolean
  stockLoadingError: string | null
}

const ProductView = ({
  productPattern,
  isProductPatternAvailable,
  selectedSize,
  handleSizeChoice,
  stock,
  isStockLoading,
  stockLoadingError
}: ProductViewProps) => {
  return (
    <div>
      { isProductPatternAvailable ?
      (<Grid container spacing={2}>
        <Grid size={12}>
          <h1>{productPattern.name}</h1>
        </Grid>

        <Grid size={12}>
          breadcrumbs
        </Grid>

        <Grid container spacing={2} size={12}>
          <Grid size={6}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {productPattern.image ? (
                <img 
                  src={productPattern.image} 
                  alt="Product Photo" 
                  width="300" 
                />
              ) : (
                <div 
                  style={{
                    width: '300px',
                    height: '451px',
                    backgroundColor: '#777777',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff'
                  }}
                >
                  <p>Zdjęcie wkrótce</p>
                </div>
              )}
            </div>
          </Grid>
          <Grid size={6}>
            <p>Materiał: {productPattern.material}</p>
            <p>{productPattern.description}</p>
            <p>Cena: {productPattern.price} zł</p>
            <p>Wybierz rozmiar:</p>
 {/*            <ToggleButtonGroup
              value={selectedSize}
              exclusive
              onClick={handleSizeChoice}
              aria-label="text alignment"
            >
              {JSON.parse(productPattern.sizes).map((sizeOpt) => (
                <ToggleButton key={sizeOpt} value={sizeOpt} aria-label={sizeOpt}>
                  {sizeOpt.toUpperCase()}
                </ToggleButton>
              ))}
            </ToggleButtonGroup> */}

            <p>Wybierz kolor: {productPattern.defaultColor}</p>
{/* 
            <ProductStock
              stock={stock}
              isStockLoading={isStockLoading}
              stockLoadingError={stockLoadingError}
            /> */}
          </Grid>
        </Grid>
      </Grid>)
      :
      (<Grid container spacing={2}>
        <Grid size={12} sx={{ textAlign: 'center' }}>
          <p>Nie znaleziono produktu o podanym numerze ID.</p>
        </Grid>
      </Grid>)
      }
    </div>

  )
}

export default ProductView