import ProductDetails from '../../models/ProductDetails'
import { useSelector } from 'react-redux'
import { type RootState } from '../../store/store'
import { useLang } from '../../contexts/LangContext'
import styles from './Cart.module.scss'
import ProductIllustration from '../Product/ProductIllustration'
import MoneyDisplay from '../MoneyDisplay'
import QuantityDisplayAdderRemover from '../QuantityDisplayAdderRemover/QuantityDisplayAdderRemover'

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
          className={styles['details']}
        >
          <div>
            <ProductIllustration 
              imageUrl={p.productPattern.image}
              width={'200px'}
              hideBadges={true}
              placeholderFontSize='20px'
            />
          </div>

          <div className={styles['details__data']}>
            <p className={styles['name']}>{p.productPattern.name}</p>
            {p.productPattern.hasMultipleSizeOpts && <p>Rozmiar:&nbsp;{p.displaySize}</p>}
            {p.productPattern.hasMultipleColorOpts && <p>Kolor:&nbsp;{lang.t(p.product.color)}</p>}
            <p>Ilość:&nbsp;{p.quantity}</p>
            <p className={styles['price']}>Cena:&nbsp;<span><MoneyDisplay amount={p.price} /></span></p>
            <QuantityDisplayAdderRemover 
              product={p} 
            />
        </div>
      </div>
      ))}
    </div>
  )
}

export default FullProductDetailsList