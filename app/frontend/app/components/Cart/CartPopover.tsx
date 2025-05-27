import Popover from '@mui/material/Popover'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import type { RootState } from '../../store/store'
import ReqSender from '../../api/reqSender'
import ProductDetails from '../../models/ProductDetails'
import { ProductPatternInterface } from '../../models/ProductPattern'

interface CartPopoverProps {
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  anchorEl: HTMLElement | null
}

const CartPopover = ({ onClose, anchorEl } : CartPopoverProps) => {
  const cart = useSelector((state: RootState) => state.cart)
  const [products, setProducts] = useState([])

  const extractProductsDetailsFromServer = (productPatterns: Array<ProductPatternInterface>): Array<ProductDetails> => {
    const allProducts = productPatterns.flatMap(obj => obj.products)
      const productsIds = cart.items.map(item => item.productId)
      const newProducts = allProducts
        .filter(p => productsIds.includes(p.id))
        .map(product => {
          const pattern = productPatterns.find(pp => pp.productPattern.id === product.productPatternId)
          return product = new ProductDetails (
            product,
            allProducts,
            pattern.productPattern,
            cart.items.find(item => item.productId === product.id).quantity
          )
        })
    return newProducts
  } 

  useEffect(() => {
    const fetchProductsDetails = async () => {
      const query = {
        ids: Array.from(new Set(cart.items.map(item => item.productPatternId)))
      }

      try {
        const res = await ReqSender.sendGetClient('products/details', query)
        if (res) {
          const productPatterns = res.data 
          const newProducts = extractProductsDetailsFromServer(productPatterns)
          setProducts(newProducts)
        }
      } catch (error) {
        console.error('Błąd pobierania szczegółów produktów w koszyku:', error, error.details)
        return null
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
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      disableRestoreFocus
    >
      <List>
        {products.length === 0 ? (
          <ListItem>
            <Typography color="textSecondary">
              Koszyk jest pusty
            </Typography>
          </ListItem>
        ) : (
          products.map(p => (
            <ListItem 
              key={p.product.id} 
              divider
            >
              <Typography>
                {p.product.id} { p.productPattern.name } { p.productPattern.variant } { p.quantity } { p.price }
              </Typography>
            </ListItem>
          ))
        )}
      </List>
    </Popover>
  )
}

export default CartPopover
