import ProductDetails from '../../models/ProductDetails'
import { useSelector } from 'react-redux'
import { type RootState } from '../../store/store'
import { useLang } from '../../contexts/LangContext'
import styles from './Cart.module.scss'
import ProductIllustration from '../Product/ProductIllustration'
import MoneyDisplay from '../MoneyDisplay'
import QuantityDisplayAdderRemover from '../QuantityDisplayAdderRemover/QuantityDisplayAdderRemover'
import { Divider } from "@mui/material"
import Link from 'next/link'

const FullProductDetailsList = () => {
  const lang = useLang()

  const cart =  useSelector((state: RootState) => state.cart)
  const products = cart.itemsDetails.map(itdet => {
    const quantity = cart.items.find(item => item.productId === itdet.product.id)?.quantity
    return new ProductDetails(itdet.product, itdet.products, itdet.pattern, quantity)
  })
  
  return (
    <div
      className={styles['details__wrapper']}
    >
      {products.map(p => (
        <div
          key={p.product.id}
          className={styles['details__item-wrapper']}
        >
          <div 
            className={[styles['details'], styles['details--large']].join(' ')}
          >
            <div className={styles['illustration']}>
              <ProductIllustration 
                imageUrl={p.productPattern.image}
                width={'150px'}
                hideBadges={true}
                placeholderFontSize='18px'
              />
            </div>

            <div className={styles['details__data']}>
              <div className={styles['data-info-wrapper']}>
                <Link 
                  href={`product/${p.product.productPatternId}`}
                  className={styles['name']}
                >
                  {p.productPattern.name}
                </Link>

                {p.productPattern.hasMultipleSizeOpts && <p>Rozmiar:&nbsp;{p.displaySize}</p>}
                {p.productPattern.hasMultipleColorOpts && <p>Kolor:&nbsp;{lang.t(p.product.color)}</p>}
                <QuantityDisplayAdderRemover 
                  product={p} 
                />  
                </div>
         
              <div className={styles['data-price-wrapper']}>
              <p className={styles['price']}>
                <MoneyDisplay amount={p.totalPrice} />
              </p>
              </div>
            </div>
          </div>
          { (products.indexOf(p) !== products.length - 1) && <Divider />}
        </div>
      ))}
    </div>
  )
}

export default FullProductDetailsList