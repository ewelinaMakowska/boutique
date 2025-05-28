import { Button, TextField } from "@mui/material"
import styles from './QuantityDisplayAdderRemover.module.scss'
import { ProductInterface } from "../../models/Product"
import { ProductPatternInterface } from "../../models/ProductPattern"
import ProductDetails from '../../models/ProductDetails'
import { useState, useEffect } from "react"
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart } from "../../store/cartSlice"
import { type RootState } from "../../store/store"
import CircularProgress from '@mui/material/CircularProgress'

interface QuantityDisplayAdderRemoverProps {
  product: ProductDetails,
}

const QuantityDisplayAdderRemover = ({
  product,
}: QuantityDisplayAdderRemoverProps) => {
  const dispatch = useDispatch()
  const cart = useSelector((state: RootState) => state.cart)
  const cartLoading = cart.itemsDetailsLoading

  const isQuantityOk = (quantity: number) : boolean => {
    const nonNegative = quantity >= 0
    const available = quantity <= product.product.stock
    return nonNegative && available
  }

  const isAddingAllowed = isQuantityOk(product.quantity + 1)
  const isRemovingAllowed = isQuantityOk(product.quantity - 1)
  const showDeleteBtn = (product.quantity - 1) <= 0

  const increaseQuantity = () => {
    if (!isAddingAllowed) return
    dispatch(addToCart({ 
      productId: product.product.id,
      productPatternId: product.product.productPatternId,
      quantity: 1 
    }))
  }

  const decreaseQuantity = () => {
    if (!isRemovingAllowed) return
    dispatch(removeFromCart({ 
      productId: product.product.id,
      productPatternId: product.product.productPatternId,
      quantity: 1 
    }))
  }

  return (  
    <div className={styles['main-wrapper']}>
      { showDeleteBtn 
      ? ('delete btn')
      : (
      <Button
        size="small"
        variant="outlined"
        onClick={decreaseQuantity}
        disableElevation
        className={styles['add-button']}
        disabled={cartLoading || !isRemovingAllowed}
        startIcon={cartLoading ? <CircularProgress size={20} color="inherit" /> : null}
      >
        { cartLoading ? '' : '-'}
      </Button>
      ) 
     }
      {product.quantity}
      <Button
        size="small"
        variant="outlined"
        onClick={increaseQuantity}
        disableElevation
        className={styles['add-button']}
        disabled={cartLoading || !isAddingAllowed}
        startIcon={cartLoading ? <CircularProgress size={20} color="inherit" /> : null}
      >
        { cartLoading ? '' : '+'}
      </Button>
    </div>
  )
}

export default QuantityDisplayAdderRemover