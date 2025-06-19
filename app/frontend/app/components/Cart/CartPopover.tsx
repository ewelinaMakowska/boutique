import { useSelector, useDispatch } from 'react-redux'
import { fetchProductsDetails, setCartItems, setItemsDetails, setItemsDetailsLoadingError } from '../../store/cartSlice'
import type { RootState, AppDispatch } from '../../store/store'
import { useSyncCartProductDetails } from '../../hooks/useSyncCartProductDetails'
import Link from 'next/link'
import ProductDetailsList from './ProductDetailsList'
import styles from './Cart.module.scss'
import Popover from '@mui/material/Popover'
import { CartState } from '../../types/CartTypes'
import { useEffect } from 'react'

interface CartPopoverProps {
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  anchorEl: HTMLElement | null
}

const CartPopover = ({ onClose, anchorEl }: CartPopoverProps) => {
  const cart: CartState = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch<AppDispatch>()

  const dataInconsistency = (cart.items?.length ?? 0) !== (cart.itemsDetails?.length ?? 0)
  const showErrorInfo =
    (dataInconsistency || cart.itemsDetailsLoadingError) && !cart.itemsDetailsLoading
  const showEmptyCartInfo =
    !showErrorInfo && !cart.itemsDetailsLoading && (cart.itemsDetails?.length ?? 0) === 0
  const showProducts =
    !showErrorInfo && !cart.itemsDetailsLoading && (cart.itemsDetails?.length ?? 0) > 0

  useSyncCartProductDetails(cart)

  const updateCartDetails = () => {
    dispatch(fetchProductsDetails())
      .unwrap()
      .then()
      .catch((err) => {
        console.error('Błąd pobierania produktów:', err)
      })
  } 

  useEffect(() => {
    if (cart.showCartPopover && showErrorInfo) {
      dispatch(fetchProductsDetails())
      .unwrap()
      .then(data => {
        dispatch(setItemsDetailsLoadingError(false))
        //process response
      })
      .catch((err) => {
        console.error('Błąd pobierania produktów:', err)
      })
    }
  }, [showErrorInfo, cart.showCartPopover])

  return (
    <Popover
      id="cart-popover"
      open={cart.showCartPopover}
      anchorEl={anchorEl}
      onClose={onClose}
      className={styles['wrapper']}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      disableRestoreFocus
      PaperProps={{
        sx: {
          width: '420px',
          maxWidth: '420px',
          padding: '20px',
        },
      }}
    >
      <div>
        <h2>Koszyk</h2>
        {showErrorInfo && (
          <div className={styles['info-div']}>
            <p>Nie udało się załadować koszyka. Spróbuj odświeżyć stronę.</p>
          </div>
        )}

        {cart.itemsDetailsLoading && (
          <div className={styles['info-div']} style={{ marginBottom: 40 }}>
            <p>Ładowanie koszyka...</p>
          </div>
        )}

        {showEmptyCartInfo && (
          <div className={styles['info-div']}>
            <p style={{ marginBottom: '45px' }}>Twój koszyk jest pusty.</p>
          </div>
        )}

        {showProducts && (
          <div>
            <ProductDetailsList />
            <div className={[styles['cart-btns-wrapper']].join(' ')}>
              <Link href="/cart" className={[styles['cart-btn']].join(' ')}>
                Przejdź do koszyka
              </Link>
              <Link
                href="/checkout"
                className={[styles['cart-btn'], styles['cart-btn--go-to-checkout']].join(' ')}
              >
                Przejdź do kasy
              </Link>
            </div>
          </div>
        )}
      </div>
    </Popover>
  )
}

export default CartPopover
