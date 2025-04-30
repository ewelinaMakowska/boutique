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
  const [inputValue, setInputValue] = useState('1')
  const [quantity, setQuantity] = useState(0)
  const [availableAmount, setAvailableAmount] = useState(product?.stock) 
  const disabled = !product || product?.stock === 0

  const isQuantityOk = (quantity: number) : boolean => {
    const greaterThanZero = quantity > 0
    const available = quantity <= availableAmount
    console.log('availableAmount', availableAmount)
    return greaterThanZero && available
  }

  const validateInput = (inputValue: string) => {
    const parsed = parseInt(inputValue)
    const isNumber = isNaN(parsed)
    if (isNumber) return null

    return isQuantityOk(parsed) ? parsed : null
  }

  const changeInputValue = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('changeInputValue', event, typeof event)
    setInputValue(event.target.value)
  }

  const changeQuantity = (event: any) => {
    console.log('changeQuantity', event, typeof event)
    const result = validateInput(event.target.validateInput)
    if (result === null) {
      setInputValue('1')
      setQuantity(0)
      return
    } 
   
    setQuantity(result)
    setInputValue(result.toString())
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