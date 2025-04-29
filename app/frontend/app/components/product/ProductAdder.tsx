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
  const disabled = !product || product?.stock === 0

  const changeQuantity = (event) => {
    console.log('changeQuantity', event, typeof event)
    setQuantity(quantity + 1)
  }

  return (  
    <div className={styles['main-wrapper']}>
      <TextField
        type="number"
        label="Ilość"
        value={quantity}
        onChange={changeQuantity}
        disabled={disabled}
        inputProps={{ min: 1, max: 10 }}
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