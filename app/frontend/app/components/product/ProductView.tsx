import ProductStock from "./ProductStock"
import ProductIllustration from "./ProductIllustration"
import MoneyDisplay from "../MoneyDisplay"
import ColorSelect from "./ColorSelect"
import SizeSelect from './SizeSelect'
import ProductAdder from './ProductAdder/ProductAdder'
import { Divider } from "@mui/material"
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

  const neededAndKnownVariant: boolean = productPattern.priceDependentOnVariant() && (product !== null) && !!product.id
  const showPrice: boolean = !productPattern.priceDependentOnVariant() || neededAndKnownVariant

  console.log('dependent', productPattern.priceDependentOnVariant())
  console.log('neededAndKnownVariant', neededAndKnownVariant)
  console.log('product', product)

  return (
    <div>
      { productPattern ?
      (<Grid 
        container 
        spacing={2} 
        className={styles['page-container']}
      >
        <Grid size={12}>
          <h1>{productPattern.name}</h1>
        </Grid>

        <Grid 
          container 
          spacing={2} 
          size={12}
        >
          <Grid 
            size={{ xs: 12, lg: 6 }}
          >
            <ProductIllustration 
              imageUrl={productPattern.image}
              available={productPattern.isAvailable}
              novelty={productPattern.isNovelty}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <div className={styles['right-col-wrapper']}>
              <div className={styles['price-wrapper']}>
                { showPrice 
                  ? (
                    <MoneyDisplay amount={productPattern.variantPrice(product?.id)} />
                  )
                  : (
                    <p>
                      Cena tego produktu może różnić się w zależności od konkretnego wariantu. Wybierz wariant produktu, aby zobaczyć cenę.
                    </p>
                  )
                }
              </div>

              {productPattern.isAvailable && !productPattern.isMonoSizedAndMonoColor && <Divider />}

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

              <Divider className={styles['margin-top']} />

              <ProductAdder 
                product={product}
              />

              <Divider />

              {productPattern.description && 
              <div 
                dangerouslySetInnerHTML={{ __html: productPattern.description }}
                style={{ marginTop: '30px' }}
              >
              </div>}
            </div>
            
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