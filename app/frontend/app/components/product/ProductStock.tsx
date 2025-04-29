'use client'

interface ProductStockProps {
  stock: number
}

const ProductStock = ({ stock }: ProductStockProps) => {
  return (
    <div 
      style={
        { marginTop: '10px',
          marginBottom: '10px'
        }}
      >
      <h3 style={{ display: 'inline-block' }}>Dostępność:</h3>
      <p 
        className="text-gray-500"
        style={{ 
          marginTop: '0px',
          marginLeft: '10px',
          display: 'inline-block'
        }}
      >
        { stock === 0 ? 'produkt niedostępny' : `${stock} szt.`}
      </p>
    </div>
  )
}

export default ProductStock
