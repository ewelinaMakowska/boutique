import { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { fetchProductsDetails, CartState, setItemsDetails } from '../../store/cartSlice'
import Link from 'next/link'
import ProductDetailsList from './ProductDetailsList'
import styles from './Cart.module.scss'
import Popover from '@mui/material/Popover'

interface CartPopoverProps {
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  onOpen: () => void
  anchorEl: HTMLElement | null
}

const CartPopover = ({ onClose, onOpen, anchorEl }: CartPopoverProps) => {
  const cart: CartState = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch<AppDispatch>()

  const prevPatternsIdsRef = useRef<string[]>([])

  const dataInconsistency = (cart.items?.length ?? 0) !== (cart.itemsDetails?.length ?? 0)
  const showErrorInfo = (dataInconsistency || cart.itemsDetailsLoadingError) && !cart.itemsDetailsLoading
  const showEmptyCartInfo = !showErrorInfo && !cart.itemsDetailsLoading && (cart.itemsDetails?.length ?? 0) === 0
  const showProducts = !showErrorInfo && !cart.itemsDetailsLoading && (cart.itemsDetails?.length ?? 0) > 0

  useEffect(() => {
    if (cart.items?.length === 0) dispatch(setItemsDetails([]))
    
    const currentPatternsIds = Array.from(new Set(cart.items.map(item => item.productPatternId))).sort()
    const prevPatternsIds = prevPatternsIdsRef.current

    const patternsIdsChanged = 
      currentPatternsIds.length !== prevPatternsIds.length ||
      currentPatternsIds.some((id, idx) => id !== prevPatternsIds[idx])

    if (patternsIdsChanged && currentPatternsIds.length > 0) dispatch(fetchProductsDetails())

    prevPatternsIdsRef.current = [...currentPatternsIds]
  }, [cart.items])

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
      PaperProps={
        {
          sx: {
            width: '420px',
            maxWidth: '420px',
            padding: '20px'
          }
        }
      }
    >
      <div>
        <h2>Koszyk</h2>
        {showErrorInfo && (
          <div className={styles['info-div']}>
            <p>Nie udało się załadować koszyka. Spróbuj odświeżyć stronę.</p>
          </div>
        )}

        {cart.itemsDetailsLoading && (
          <div className={styles['info-div']}>
            <p>Ładowanie koszyka...</p>
          </div>
        )}

        {showEmptyCartInfo && (
          <div className={styles['info-div']}>
            <p>Twój koszyk jest pusty</p>
          </div>
        )}

        {showProducts && (
          <div>
            <ProductDetailsList />
            <div className={[styles['cart-btns-wrapper']].join(' ')}>
              <Link 
                href="/cart" 
                className={[styles['cart-btn']].join(' ')}
              >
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