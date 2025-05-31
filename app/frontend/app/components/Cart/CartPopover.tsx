import { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState, AppDispatch } from '../../store/store'
import { setItemsDetails } from '../../store/cartSlice'
import { transformItemsDetailsToMatchItems } from '../../services/cartServiceHelpers'
import Link from 'next/link'
import ProductDetailsList from './ProductDetailsList'
import styles from './Cart.module.scss'
import Popover from '@mui/material/Popover'
import { fetchProductsDetails } from '../../store/cartSlice'
import { CartState } from '../../types/CartTypes'

interface CartPopoverProps {
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  anchorEl: HTMLElement | null
}

const CartPopover = ({ onClose, anchorEl }: CartPopoverProps) => {
  const cart: CartState = useSelector((state: RootState) => state.cart)
  const dispatch = useDispatch<AppDispatch>()
  const prevPatternsIdsRef = useRef<string[]>([])
   
  const dataInconsistency = (cart.items?.length ?? 0) !== (cart.itemsDetails?.length ?? 0)
  const showErrorInfo = (dataInconsistency || cart.itemsDetailsLoadingError) && !cart.itemsDetailsLoading
  const showEmptyCartInfo = !showErrorInfo && !cart.itemsDetailsLoading && (cart.itemsDetails?.length ?? 0) === 0
  const showProducts = !showErrorInfo && !cart.itemsDetailsLoading && (cart.itemsDetails?.length ?? 0) > 0

  useEffect(() => {
    console.log('popover use effect')
    if (cart.items.length === 0) dispatch(setItemsDetails([]))
       
    const currentPatternsIds = Array.from(new Set(cart.items.map(item => item.productPatternId))).sort()
    const prevPatternsIds = prevPatternsIdsRef.current

    const patternsIdsChanged = 
      currentPatternsIds.length !== prevPatternsIds.length ||
      currentPatternsIds.some((id, idx) => id !== prevPatternsIds[idx])

    if (patternsIdsChanged && currentPatternsIds.length > 0) dispatch(fetchProductsDetails())

    prevPatternsIdsRef.current = [...currentPatternsIds]

    if (!patternsIdsChanged && (cart.items.length > 0) && (cart.itemsDetails.length > 0))  {
      const newDetails = transformItemsDetailsToMatchItems(cart.items, cart.itemsDetails)
      dispatch(setItemsDetails(newDetails))
    }
  }, [cart.items])

  console.log('items', cart.items)
  console.log('details', cart.itemsDetails)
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
            <p style={{ marginBottom: '45px' }}>Twój koszyk jest pusty.</p>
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