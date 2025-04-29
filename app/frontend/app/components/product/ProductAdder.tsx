import { Button, TextField } from "@mui/material"
import styles from './ProductAdder.module.scss'
import ProductPattern from "../../models/ProductPattern"
import { ProductInterface } from "../../models/Product"
import { useState, useEffect } from "react"

interface ProductAdderProps {
  product: ProductInterface | null,
  productPattern: ProductPattern,
  addToCart: any,
}

const ProductAdder = ({
  product,
  productPattern,
  addToCart
}: ProductAdderProps) => {
  const [quantity, setQuantity] = useState(1)
  const [availableAmount, setAvailableAmount] = useState(product?.stock) 
  const disabled = !product || product?.stock === 0

  const validateInput = (inputValue: string) : number | null => {
    return parseInt(inputValue)
  }

  const isQuantityOk = (quantity: number) : boolean => {
    const greaterThanZero = quantity >= 0
    const available = quantity <= availableAmount
    console.log('availableAmount', availableAmount)
    return greaterThanZero && available
  }

  const increaseQuantity = () => {
    const newQuantity = quantity + 1
    console.log('increaseQuantity', isQuantityOk(newQuantity))
    if (isQuantityOk(newQuantity)) setQuantity(newQuantity)
  }

  const decreaseQuantity = () => {
    const newQuantity = quantity - 1
    if (isQuantityOk(newQuantity)) setQuantity(newQuantity)
  }

  const setNewQuantity = (newQuantity : number) => {
    if (isQuantityOk(newQuantity)) setQuantity(newQuantity)
  }

  const handleUpArrow = (event: any) => {
    console.log('upArrow', event)
    increaseQuantity()
  }

  const handleDownArrow = (event: any) => {
    console.log('downArrow', event)
    decreaseQuantity()
  }

  const changeQuantity = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('changeQuantity', event, typeof event)
    if (!product?.stock) return

    const inputValue: number | null = validateInput(event.target.value)
    if (!inputValue === null) return

    const up = (inputValue - quantity) === 1
    const down = (inputValue - quantity) === -1

    if (up) {
      console.log('up')
      increaseQuantity()
    } else if (down) {
      console.log('down')
      decreaseQuantity()
    } else {
      console.log('else')
      setNewQuantity(inputValue)
    }
  }

  useEffect(() => {
    product?.stock ? setAvailableAmount(product.stock) : setAvailableAmount(0)
  }, [product])

  return (  
    <div className={styles['main-wrapper']}>
      <TextField
        type="number"
        label="Ilość"
        value={quantity}
        onChange={changeQuantity}
        onKeyUp={handleUpArrow}
        onKeyDown={handleDownArrow}
        disabled={disabled}
        slotProps={{
          input: {},
          htmlInput: {
            min: 1,
            max: product?.stock || 0,
          },
        }}
      />

      <Button
        size="large"
        variant="contained"
        disableElevation
        className={styles['add-button']}
        disabled={disabled}
      >
        Dodaj do koszyka
      </Button>
    </div>
  )
}

export default ProductAdder