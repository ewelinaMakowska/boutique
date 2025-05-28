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
  const disabled = cartLoading

  const isQuantityOk = (quantity: number) : boolean => {
    const nonNegative = quantity >= 0
    const available = quantity <= product.product.stock
    return nonNegative && available
  }

  const increaseQuantity = () => {
    const newQuantity =  product.quantity + 1
    if (isQuantityOk(newQuantity)) {
      dispatch(addToCart({ 
        productId: product.product.id,
        productPatternId: product.product.productPatternId,
        quantity: 1 
      }))
    }
  }

  const decreaseQuantity = () => {
    const newQuantity =  product.quantity - 1
    if (isQuantityOk(newQuantity)) {
      dispatch(removeFromCart({ 
        productId: product.product.id,
        productPatternId: product.product.productPatternId,
        quantity: 1 
      }))
    }
  }

  return (  
    <div className={styles['main-wrapper']}>
      <Button
        size="small"
        variant="outlined"
        onClick={decreaseQuantity}
        disableElevation
        className={styles['add-button']}
        disabled={disabled}
        startIcon={cartLoading ? <CircularProgress size={20} color="inherit" /> : null}
      >
        { cartLoading ? '' : '-'}
      </Button>
      {product.quantity}
      <Button
        size="small"
        variant="outlined"
        onClick={increaseQuantity}
        disableElevation
        className={styles['add-button']}
        disabled={disabled}
        startIcon={cartLoading ? <CircularProgress size={20} color="inherit" /> : null}
      >
        { cartLoading ? '' : '+'}
      </Button>
    </div>
  )
}

export default QuantityDisplayAdderRemover