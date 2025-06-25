import { useSelector } from 'react-redux'
import { type RootState } from '../../store/store'
import { useLang } from '../../contexts/LangContext'
import styles from './Cart.module.scss'
import ProductIllustration from '../ProductC/ProductIllustration'
import MoneyDisplay from '../MoneyDisplay'
import Cart from '../../models/Cart'
import { useState, useEffect } from 'react'

const ProductDetailsList = () => {
  const lang = useLang()

  const cartState = useSelector((state: RootState) => state.cart)
  const [cart, setCart] = useState(new Cart(cartState))

  useEffect(() => {
    setCart(new Cart(cartState))
  }, [cartState.items])

  return (
    <div className={styles['details__wrapper']}>
      {cart.productsDetails.map((p) => (
        <div key={p.product.id} className={styles['details']}>
          <div>
            <ProductIllustration
              imageUrl={p.productPattern.image}
              width={'110px'}
              hideBadges={true}
              placeholderFontSize="18px"
            />
          </div>

          <div className={styles['details__data']}>
            <p className={styles['name']}>{p.productPattern.name}</p>
            {p.productPattern.hasMultipleSizeOpts && <p>Rozmiar:&nbsp;{p.displaySize}</p>}
            {p.productPattern.hasMultipleColorOpts && <p>Kolor:&nbsp;{lang.t(p.product.color)}</p>}
            <p>Ilość:&nbsp;{p.quantity}</p>
            <p>
              Cena za sztukę:&nbsp;
              <span>
                <MoneyDisplay amount={p.price} />
              </span>
            </p>
            <p className={styles['price']}>
              Cena:&nbsp;
              <span>
                <MoneyDisplay amount={p.totalPrice} />
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductDetailsList
