import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import Popover from '@mui/material/Popover'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Typography from '@mui/material/Typography'
import type { RootState } from '../../store/store'
import ReqSender from '../../api/reqSender'
import ProductDetails from '../../models/ProductDetails'
import { ProductPatternInterface } from '../../models/ProductPattern'
import styles from './Cart.module.scss'

interface CartPopoverProps {
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  anchorEl: HTMLElement | null
}

const CartPopover = ({ onClose, anchorEl }: CartPopoverProps) => {
  const cart = useSelector((state: RootState) => state.cart)
  const [products, setProducts] = useState<ProductDetails[]>([])
  const [productsLoading, setProductsLoading] = useState(false)

  const showEmptyCartInfo = !productsLoading && products.length === 0
  const showProducts = !productsLoading && products.length > 0

  // Uwaga: tutaj podaję typy, poprawiam mapowanie produktów do ProductDetails
  const extractProductsDetailsFromServer = (productPatterns: Array<ProductPatternInterface>): Array<ProductDetails> => {
    const allProducts = productPatterns.flatMap(obj => obj.products)
    const productsIds = cart.items.map(item => item.productId)
    return allProducts
      .filter(p => productsIds.includes(p.id))
      .map(product => {
        const pattern = productPatterns.find(pp => pp.productPattern.id === product.productPatternId)
        return new ProductDetails(
          product,
          allProducts,
          pattern?.productPattern, // użyj optional chaining dla bezpieczeństwa
          cart.items.find(item => item.productId === product.id)?.quantity ?? 1
        )
      })
  }

  useEffect(() => {
    const fetchProductsDetails = async () => {
      setProductsLoading(true)
      try {
        const query = {
          ids: Array.from(new Set(cart.items.map(item => item.productPatternId)))
        }
        const res = await ReqSender.sendGetClient('products/details', query)
        if (res && res.data) {
          const productPatterns = res.data
          const newProducts = extractProductsDetailsFromServer(productPatterns)
          setProducts(newProducts)
        }
      } catch (error: any) {
        console.error('Błąd pobierania szczegółów produktów w koszyku:', error, error?.details)
      } finally {
        setProductsLoading(false)
      }
    }

    fetchProductsDetails()
  }, [cart.items])

  return (
    <Popover
      id="cart-popover"
      open={!!anchorEl}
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
            width: '300px',
            maxWidth: '800px'
          }
        }
      }
    >
      <div>
        {productsLoading && (
          <div>
            <p>Ładowanie koszyka...</p>
          </div>
        )}

        {showEmptyCartInfo && (
          <div>
            <p>Koszyk jest pusty</p>
          </div>
        )}

        {showProducts && (
          <List>
            {products.map(p => (
              <ListItem key={p.product.id} divider>
                <Typography>
                  {p.product.id} {p.productPattern?.name} {p.productPattern?.variant} {p.quantity} {p.price}
                </Typography>
              </ListItem>
            ))}
          </List>
        )}
      </div>
    </Popover>
  )
}

export default CartPopover