import Popover from '@mui/material/Popover'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import type { RootState } from '../../store/store'
import ReqSender from '../../api/reqSender'

interface CartPopoverProps {
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  anchorEl: HTMLElement | null
}

const CartPopover = ({ onClose, anchorEl } : CartPopoverProps) => {
  const cart = useSelector((state: RootState) => state.cart)
  const [products, setProducts] = useState([])

  useEffect(() => {
    const fetchProductsDetails = async () => {
      const query = {
        ids: cart.items.map(item => item.productPatternId)
      }

      try {
        const res = await ReqSender.sendGetClient('products/details', query)
        if (res) setProducts(res.data) 
        console.log('products', products)
      } catch (error) {
        console.error('Błąd pobierania szczegółów produktów w koszyku:', error, error.details)
        return null
      }
    }

    fetchProductsDetails()
  }, [cart])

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
        {cart.items.length === 0 ? (
          <ListItem>
            <Typography color="textSecondary">
              Koszyk jest pusty
            </Typography>
          </ListItem>
        ) : (
          cart.items.map(item => (
            <ListItem key={item.productId} divider>
              <Typography>
                Produkt: {item.productId}, Model: {item.productPatternId}, Ilość: {item.quantity}
              </Typography>
            </ListItem>
          ))
        )}
      </List>
    </Popover>
  )
}

export default CartPopover
