import ProductStock from './ProductStock'
import ProductIllustration from './ProductIllustration'
import MoneyDisplay from '../MoneyDisplay'
import ColorSelect from './ColorSelect'
import SizeSelect from './SizeSelect'
import ProductAdder from './ProductAdder/ProductAdder'
import { Divider } from '@mui/material'
import Grid from '@mui/material/Grid2'
import styles from './ProductView.module.scss'
import ClientProviders from '../../contexts/ClientProviders'

interface ProductViewProps {
  productPattern: any
  product: any
  selectedColorFromURL: string | null
  selectedSizeFromURL: string | null
}

const ProductView = ({
  productPattern,
  product,
  selectedColorFromURL,
  selectedSizeFromURL,
}: ProductViewProps) => {
  const neededAndKnownVariant =
    productPattern.priceDependentOnVariant && product !== null && !!product.id
  const showPrice = !productPattern.priceDependentOnVariant || neededAndKnownVariant

  return (
    <div>
      <Grid container spacing={2} className={styles['page-container']}>
        <Grid size={12}>
          <h1>{productPattern.name}</h1>
        </Grid>

        <Grid container spacing={2} size={12}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <ProductIllustration
              imageUrl={productPattern.image}
              available={productPattern.isAvailable}
              novelty={productPattern.isNovelty}
            />
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <div className={styles['right-col-wrapper']}>
              <div className={styles['price-wrapper']}>
                {showPrice ? (
                  <MoneyDisplay amount={productPattern.variantPrice(product?.id)} />
                ) : (
                  <p>
                    Cena tego produktu może różnić się w zależności od wariantu. Wybierz wariant,
                    aby zobaczyć cenę.
                  </p>
                )}
              </div>

              {productPattern.isAvailable && !productPattern.isMonoSizedAndMonoColor && <Divider />}

              {productPattern.hasMultipleColorOpts && (
                <ColorSelect
                  colorOpts={productPattern.colorOpts}
                  selectedColorFromURL={selectedColorFromURL}
                />
              )}

              {productPattern.hasMultipleSizeOpts && (
                <SizeSelect
                  sizeOpts={productPattern.sizeOpts}
                  selectedSizeFromURL={selectedSizeFromURL}
                  color={selectedColorFromURL}
                />
              )}

              {product !== null && <ProductStock stock={product.stock || 0} />}
              <Divider className={styles['margin-top']} />

              <ClientProviders>
                <ProductAdder product={product} />
              </ClientProviders>
              <Divider />

              {productPattern.description && (
                <div
                  dangerouslySetInnerHTML={{ __html: productPattern.description }}
                  style={{ marginTop: '30px' }}
                />
              )}
            </div>
          </Grid>
        </Grid>
      </Grid>
    </div>
  )
}

export default ProductView
