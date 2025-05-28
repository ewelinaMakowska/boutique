import { Button, TextField, IconButton } from "@mui/material"
import CircularProgress from '@mui/material/CircularProgress'
import { Add, Remove, Delete } from '@mui/icons-material'
import styles from './QuantityDisplayAdderRemover.module.scss'
import { ProductInterface } from "../../models/Product"
import { ProductPatternInterface } from "../../models/ProductPattern"
import ProductDetails from '../../models/ProductDetails'
import { useState, useEffect } from "react"
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart } from "../../store/cartSlice"
import { type RootState } from "../../store/store"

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
    <div className={styles['add-remove-control']}>
      { showDeleteBtn 
      ? (
      <IconButton
        size="small"
        onClick={decreaseQuantity}
        className={styles['circle-btn']}
        disabled={cartLoading || !isRemovingAllowed}
      >
        <Delete />
      </IconButton>
      )
      : (
      <IconButton
        size="small"
        onClick={decreaseQuantity}
        className={styles['circle-btn']}
        disabled={cartLoading || !isRemovingAllowed}
      >
        <Remove />
      </IconButton>
      ) 
     }
      {product.quantity}
      <IconButton
        size="small"
        onClick={increaseQuantity}
        className={styles['circle-btn']}
        disabled={cartLoading || !isRemovingAllowed}
      >
        <Add />
      </IconButton>
    </div>
  )
}

export default QuantityDisplayAdderRemover