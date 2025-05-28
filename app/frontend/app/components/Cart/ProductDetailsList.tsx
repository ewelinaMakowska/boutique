import ProductDetails from '../../models/ProductDetails'
import { useSelector } from 'react-redux'
import { type RootState } from '../../store/store'
import { useLang } from '../../contexts/LangContext'
import styles from './Cart.module.scss'
import ProductIllustration from '../Product/ProductIllustration'
import MoneyDisplay from '../MoneyDisplay'

const ProductDetailsList = () => {
  const lang = useLang()
  const rawProds = useSelector((state: RootState) => state.cart.itemsDetails)
  const products = rawProds.map(rp => new ProductDetails(rp.product, rp.products, rp.pattern, rp.quantity))
  
  console.log('rawprods', rawProds)
  console.log('prods', products)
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
              width={'110px'}
              hideBadges={true}
              placeholderFontSize='18px'
            />
          </div>

          <div className={styles['details__data']}>
            <p className={styles['name']}>{p.productPattern.name}</p>
            {p.productPattern.hasMultipleSizeOpts && <p>Rozmiar:&nbsp;{p.displaySize}</p>}
            {p.productPattern.hasMultipleColorOpts && <p>Kolor:&nbsp;{lang.t(p.product.color)}</p>}
            <p>Ilość:&nbsp;{p.quantity}</p>
            <p className={styles['price']}>Cena:&nbsp;<span><MoneyDisplay amount={p.price} /></span></p>
        </div>
      </div>
      ))}
    </div>
  )
}

export default ProductDetailsList