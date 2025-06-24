'use client'

import { Button, TextField } from '@mui/material'
import styles from './ProductAdder.module.scss'
import { ProductInterface } from '../../../models/Product'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../../../store/store'
import { setShowCartPopover, addToCart } from '../../../store/cartSlice'
import { CartState } from '../../../types/CartTypes'
import CircularProgress from '@mui/material/CircularProgress'

interface ProductAdderProps {
  product: ProductInterface | null
}

const ProductAdder = ({ product }: ProductAdderProps) => {
  const dispatch = useDispatch()

  const cart: CartState = useSelector((state: RootState) => state.cart)
  const cartLoading = cart.itemsDetailsLoading

  const [inputValue, setInputValue] = useState('1')
  const [quantity, setQuantity] = useState(1)
  const [availableAmount, setAvailableAmount] = useState(product?.stock || 0)
  const disabled = cartLoading || !product || product?.stock === 0

  const isQuantityOk = (quantity: number): boolean => {
    const greaterThanZero = quantity > 0
    const available = quantity <= availableAmount
    return greaterThanZero && available
  }

  const validateInput = (inputValue: string) => {
    const parsed = parseInt(inputValue)
    const isNumber = isNaN(parsed)
    if (isNumber) return null

    return isQuantityOk(parsed) ? parsed : null
  }

  const changeInputValue = (event: React.ChangeEvent<HTMLInputElement>) =>
    setInputValue(event.target.value)

  const changeQuantity = (event: React.FocusEvent<HTMLInputElement>) => {
    const result = validateInput(event.target.value)
    if (result === null) {
      setInputValue('1')
      setQuantity(1)
      return
    }

    setQuantity(result)
    setInputValue(result.toString())
  }

  const handleAddToCart = (event) => {
    console.log('add to cart', event, typeof event)
    dispatch(
      addToCart({
        productId: product.id,
        productPatternId: product.productPatternId,
        quantity,
      })
    )
    dispatch(setShowCartPopover(true))
    setInputValue('1')
    setQuantity(1)
  }

  useEffect(() => {
    product?.stock ? setAvailableAmount(product.stock) : setAvailableAmount(0)
  }, [product])

  return (
    <div className={styles['main-wrapper']}>
      <TextField
        type="number"
        label="Ilość"
        className={styles['quantity-select']}
        value={inputValue}
        onChange={changeInputValue}
        onBlur={changeQuantity}
        disabled={disabled}
        slotProps={{
          input: {},
          htmlInput: {
            min: 1,
            max: product?.stock || 1,
          },
        }}
      />

      <Button
        size="large"
        variant="contained"
        onClick={handleAddToCart}
        disableElevation
        className={styles['add-button']}
        disabled={disabled}
        startIcon={cartLoading ? <CircularProgress size={20} color="inherit" /> : null}
      >
        {cartLoading ? '' : 'Dodaj do koszyka'}
      </Button>
    </div>
  )
}

export default ProductAdder
