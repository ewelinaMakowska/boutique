import Popover from '@mui/material/Popover'
import List from '@mui/material/List'
import ListItem from '@mui/material/ListItem'
import Typography from '@mui/material/Typography'
import { useSelector } from 'react-redux'
import type { RootState } from '../../store/store'

interface CartPopoverProps {
  open: boolean
  onClose: (event: React.MouseEvent<HTMLElement>) => void
  onOpen: (event: React.MouseEvent<HTMLElement>) => void,
  anchorEl: HTMLElement | null
}

const CartPopover = ({ open, onOpen, onClose, anchorEl } : CartPopoverProps) => {
  const cartItems = []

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
      PaperProps={{
        onMouseEnter: onOpen,
        onMouseLeave: onClose,
        style: { minWidth: 300 }
      }}
      disableRestoreFocus
    >
      <List>
        {cartItems.length === 0 ? (
          <ListItem>
            <Typography color="textSecondary">
              Koszyk jest pusty
            </Typography>
          </ListItem>
        ) : (
          cartItems.map(item => (
            <ListItem key={item.productId} divider>
              <Typography>
                Produkt: {item.productId}, Ilość: {item.quantity}
              </Typography>
            </ListItem>
          ))
        )}
      </List>
    </Popover>
  )
}

export default CartPopover
