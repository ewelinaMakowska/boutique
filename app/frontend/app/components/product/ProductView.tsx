import ProductStock from "./ProductStock"
import ProductIllustration from "./ProductIllustration"
import MoneyDisplay from "../MoneyDisplay"
import ColorSelect from "./ColorSelect"
import SizeSelect from './SizeSelect'
import { Divider, Button, TextField } from "@mui/material"
import Grid from '@mui/material/Grid2'
import styles from './ProductView.module.scss'
import { SelectChangeEvent } from '@mui/material'
import { ProductInterface } from "../../models/Product"
import ProductPattern from "../../models/ProductPattern"

interface ProductViewProps {
  productPattern: ProductPattern,
  product: ProductInterface
  handleSizeChoice: (event: SelectChangeEvent<unknown>) => void
  selectedSizeFromURL: string
  handleColorChoice: (event: SelectChangeEvent<unknown>) => void
  selectedColorFromURL: string,
}

const ProductView = ({
  productPattern,
  product,
  handleSizeChoice,
  selectedSizeFromURL,
  handleColorChoice,
  selectedColorFromURL,
}: ProductViewProps) => {

  return (
    <div>
      { productPattern ?
      (<Grid container spacing={2} className="page-container">
        <Grid size={12}>
          <h1>{productPattern.name}</h1>
        </Grid>

        <Grid container spacing={2} size={12}>
          <Grid size={6}>
            <ProductIllustration 
              imageUrl={productPattern.image}
              available={productPattern.isAvailable}
              novelty={productPattern.isNovelty}
            />
          </Grid>
          <Grid size={6}>
            <div className={styles['price-wrapper']}>
              <MoneyDisplay amount={productPattern.price} />
            </div>

            <Divider />

            {(productPattern.hasMultipleColorOpts) && (
              <ColorSelect 
                colorOpts={productPattern.colorOpts}
                handleColorChoice={handleColorChoice}
                selectedColorFromURL={selectedColorFromURL}
              />
            )}

            {(productPattern.hasMultipleSizeOpts) && (
              <SizeSelect 
                sizeOpts={productPattern.sizeOpts}
                handleSizeChoice={handleSizeChoice}
                selectedSizeFromURL={selectedSizeFromURL}
                color={selectedColorFromURL}
              />
            )}  

            {product !== null && <ProductStock
              stock={product.stock || 0}
            />}   

            <Divider />

            <div>

              <TextField
                type="number"
                label="Ilość"
                value={3}
                onChange={(e) => console.log(e)}
                inputProps={{ min: 1, max: 10 }}
              />

              <Button
                variant="outlined"
                size="large"
              >
                Dodaj do koszyka
              </Button>
            </div>

            <Divider />

            {productPattern.description && 
            <div 
              dangerouslySetInnerHTML={{ __html: productPattern.description }}
              style={{ marginTop: '30px' }}
            >
            </div>}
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