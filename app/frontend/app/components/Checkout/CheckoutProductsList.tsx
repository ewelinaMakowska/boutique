import { useLang } from '../../contexts/LangContext'
import styles from '../Cart/Cart.module.scss'
import ProductIllustration from '../ProductC/ProductIllustration'
import MoneyDisplay from '../MoneyDisplay'
import { OrderProduct } from '../../types/OrderTypes'
import ProductPattern from '../../models/ProductPattern'

interface CheckoutProductsListPropsInterface {
  products: Array<OrderProduct>
}

const CheckoutProductsList = ({ products }: CheckoutProductsListPropsInterface) => {
  const lang = useLang()

  return (
    <div className={styles['details__wrapper']}>
      {products.map((p) => (
        <div key={p.productId} className={styles['details']}>
          <div>
            <ProductIllustration
              imageUrl={p.imageUrl}
              width={'110px'}
              hideBadges={true}
              placeholderFontSize="18px"
            />
          </div>

          <div className={[styles['details__data'], styles['checkout-details__data']].join(' ')}>
            <p className={styles['name']}>{p.modelName}</p>
            {p.size && <p>Rozmiar:&nbsp;{ProductPattern.mapLetterSize(p.size)}</p>}
            {p.color && <p>Kolor:&nbsp;{lang.t(p.color)}</p>}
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

export default CheckoutProductsList
