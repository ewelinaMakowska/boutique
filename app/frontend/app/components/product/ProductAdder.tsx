import { Button, TextField } from "@mui/material"
import styles from './ProductAdder.module.scss'
import ProductPattern from "../../models/ProductPattern"
import { ProductPatternInterface } from "../../models/ProductPattern"
import { ProductInterface } from "../../models/Product"
import { useState } from "react"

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
  const [availableAmount, setAvailableAmount] = useState(product?.stock || 0) 
  const disabled = !product || product?.stock === 0

  const validateInput = (inputValue: string) : number | null => {
    return parseInt(inputValue)
  }

  const handleUpArrow = (event: any) => {
    console.log('up', event)
  }

  const handleDownArrow = (event: any) => {
    console.log('down', event)

  }

  const changeQuantity = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('changeQuantity', event, typeof event)
    if (!product?.stock) return

    const inputValue: number | null = validateInput(event.target.value)
    if (!inputValue === null) return

    const up = (inputValue - quantity) === 1
    const down = (inputValue - quantity) === -1

    if (up) {
      setQuantity(quantity + 1)
    } else if (down) {
      setQuantity(quantity - 1)
    } else {
      setQuantity(inputValue)
    }
  }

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