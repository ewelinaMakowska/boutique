import ProductStock from "./ProductStock"
import { ToggleButtonGroup, ToggleButton } from "@mui/material"

interface ProductViewProps {
  productPattern: any
  selectedSize: string | null
  handleSizeChoice: (event: React.MouseEvent<HTMLInputElement>) => void
  stock: number | null
  isStockLoading: boolean
  stockLoadingError: string | null
}

const ProductView = ({
  productPattern,
  selectedSize,
  handleSizeChoice,
  stock,
  isStockLoading,
  stockLoadingError
}: ProductViewProps) => {
  return (
    <div>
      <div>
        <h1>{productPattern.name}</h1>
        <img src={productPattern.image} alt={productPattern.name} width="300" />
        <p>Materiał: {productPattern.material}</p>
        <p>{productPattern.description}</p>
        <p>Cena: {productPattern.price} zł</p>
        <br />
      </div>

      <p>Wybierz rozmiar:</p>
      <ToggleButtonGroup
        value={selectedSize}
        exclusive
        onClick={handleSizeChoice}
        aria-label="text alignment"
      >
        {JSON.parse(productPattern.sizes).map((sizeOpt) => (
          <ToggleButton key={sizeOpt} value={sizeOpt} aria-label={sizeOpt}>
            {sizeOpt.toUpperCase()}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>

      <p>Wybierz kolor: {productPattern.defaultColor}</p>

      <ProductStock
        stock={stock}
        isStockLoading={isStockLoading}
        stockLoadingError={stockLoadingError}
      />
    </div>
  )
}

export default ProductView