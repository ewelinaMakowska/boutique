import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setItemsDetailsLoading } from '../../store/cartSlice'
import type { RootState } from '../../store/store'
import Link from 'next/link'
import qs from 'qs'
import { ProductInterface } from '../../models/Product'
import ProductDetails from '../../models/ProductDetails'
import { ProductPatternInterface } from '../../models/ProductPattern'
import ReqSender from '../../api/reqSender'
import ProductDetailsList from './ProductDetailsList'
import styles from './Cart.module.scss'
import Popover from '@mui/material/Popover'

interface CartPopoverProps {
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  onOpen: () => void
  anchorEl: HTMLElement | null
}

const CartPopover = ({ onClose, onOpen, anchorEl }: CartPopoverProps) => {
  const cart = useSelector((state: RootState) => state.cart)
 
  const dispatch = useDispatch()

  const [products, setProducts] = useState<ProductDetails[]>([])
  const [productsLoading, setProductsLoading] = useState(false)
  const [productsLoadingError, setProductsLoadingError] = useState(false)

  const dataInconsistency = cart.items.length !== products.length
  const showErrorInfo = (dataInconsistency || productsLoadingError) && !productsLoading
  const showEmptyCartInfo = !showErrorInfo && !productsLoading && products.length === 0
  const showProducts = !showErrorInfo && !productsLoading && products.length > 0

  interface DetailsObjFromDb {
    productPattern: ProductPatternInterface,
    products: Array<ProductInterface>
  }

  const extractProductsDetailsFromServer = (productPatterns: Array<DetailsObjFromDb>): Array<ProductDetails> => {
    const allProducts = productPatterns.flatMap(obj => obj.products)
    const productsIds = cart.items.map(item => item.productId)
    return allProducts
      .filter(p => productsIds.includes(p.id))
      .map(product => {
        const pattern = productPatterns.find(pp => pp.productPattern.id === product.productPatternId)
        return new ProductDetails(
          product,
          allProducts,
          pattern?.productPattern, 
          cart.items.find(item => item.productId === product.id)?.quantity ?? 1
        )
      })
  }

  useEffect(() => {
    const fetchProductsDetails = async () => {
      console.log('fetchProductsDetails')
      setProductsLoading(true)
      setProductsLoadingError(false)
      try {
        const query = {
          ids: Array.from(new Set(cart.items.map(item => item.productPatternId)))
        }

        const queryString = qs.stringify(query, { arrayFormat: 'repeat' })

        const res = await ReqSender.sendGetClient('products/details', queryString)
        if (res && res.data) {
          const productPatterns = res.data
          const newProducts = extractProductsDetailsFromServer(productPatterns)
          setProducts(newProducts)
        }
      } catch (error: any) {
        console.error('Błąd pobierania szczegółów produktów w koszyku:', error, error?.details)
        setProductsLoadingError(true)
      } finally {
        setProductsLoading(false)
      }
    }
    if (cart.items.length) fetchProductsDetails()
  }, [cart.items])

  useEffect(() => {
    dispatch(setItemsDetailsLoading(productsLoading))
  }, [productsLoading])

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

        {productsLoading && (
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
            <ProductDetailsList products={products} />
            <div className={[styles['cart-btns-wrapper']].join(' ')}>
              <Link 
                href="/cart" 
                className={[styles['cart-btn']].join(' ')}
              >
                Zobacz koszyk
              </Link>
              <Link 
                href="/checkout" 
                className={[styles['cart-btn'], styles['cart-btn--go-to-checkout']].join(' ')}
              >
                Przejdź do podsumowania
              </Link>
            </div>
          </div>
        )}
      </div>
    </Popover>
  )
}

export default CartPopover