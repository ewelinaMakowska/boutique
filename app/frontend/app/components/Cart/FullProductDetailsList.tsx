import ProductDetails from '../../models/ProductDetails'
import { useLang } from '../../contexts/LangContext'
import styles from './Cart.module.scss'
import { Divider, useTheme, useMediaQuery } from '@mui/material'
import ProductIllustration from '../Product/ProductIllustration'
import MoneyDisplay from '../MoneyDisplay'
import QuantityDisplayAdderRemover from '../QuantityDisplayAdderRemover/QuantityDisplayAdderRemover'
import Link from 'next/link'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'
import { CartState } from '../../types/CartTypes'

interface FullProductDetailsListInterface {
  products: Array<ProductDetails>
}

const FullProductDetailsList = ({ products }: FullProductDetailsListInterface) => {
  const lang = useLang()
  const cart: CartState = useSelector((state: RootState) => state.cart)
  const loading = cart.itemsDetailsLoading

  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.only('xs'))

  const detailsDivClasses = isSmallScreen 
    ? [styles['details'], styles['details--large'], styles['details-xs']] .join(' ')
    : [styles['details'], styles['details--large']] .join(' ')

  if (loading || !products || !products.length) return null
  return (
    <div className={styles['details__wrapper']}>
      {products.map((p) => (
        <div key={p.product.id} className={styles['details__item-wrapper']}>
          <div className={detailsDivClasses}>
            <div className={styles['illustration']}>
              <ProductIllustration
                imageUrl={p.productPattern.image}
                width={'150px'}
                hideBadges={true}
                placeholderFontSize="18px"
              />
            </div>

            <div className={styles['details__data']}>
              <div className={styles['data-info-wrapper']}>
                <Link href={`product/${p.product?.productPatternId}`} className={styles['name']}>
                  {p.productPattern.name}
                </Link>

                {p.productPattern.hasMultipleSizeOpts && <p>Rozmiar:&nbsp;{p.displaySize}</p>}
                {p.productPattern.hasMultipleColorOpts && (
                  <p>Kolor:&nbsp;{lang.t(p.product.color)}</p>
                )}
                <p>
                  Cena za sztukę:&nbsp;
                  <MoneyDisplay amount={p.price} />
                </p>
                <QuantityDisplayAdderRemover product={p} />
              </div>

              <div className={styles['data-price-wrapper']}>
                <p className={styles['price']}>
                  <MoneyDisplay amount={p.totalPrice} />
                </p>
              </div>
            </div>
          </div>
          {products.indexOf(p) !== products.length - 1 && <Divider />}
        </div>
      ))}
    </div>
  )
}

export default FullProductDetailsList
