'use client'

interface ProductStockProps {
  stock: number
}

const ProductStock = ({ stock }: ProductStockProps) => {
  return (
    <div style={{ marginTop: '10px' }}>
      <h3>Dostępność:</h3>
      <p 
        className="text-gray-500"
        style={{ marginTop: '0px' }}
      >
        { stock === 0 ? 'Produkt niedostępny' : `Dostępność: ${stock} szt.`}
      </p>
    </div>
  )
}

export default ProductStock
