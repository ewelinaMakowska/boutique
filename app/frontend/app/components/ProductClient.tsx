"use client"

import { useEffect, useState } from "react"

interface Product {
  id: string
  name: string
  description: string
  image: string
  price: number,
  material: string
}

interface Stock {
  stock: number
}

const ProductClient = ({ product }: { product: Product }) => {
  const [stock, setStock] = useState<Stock | null>(null)

  useEffect(() => {
    const fetchStock = async () => {
      console.log('fetch stock')
    /*   const res = await fetch(`/api/stock/${product.id}`, {
        cache: "no-store",
      }) */

        try {
          const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_2}/api/products/${product.id}/stock`)  
          if (res.ok) {
            setStock(await res.json())
          }  
        } catch (error) {
          console.log('Błąd pobierania stanu produktu (client component)', error)
        } 
    }

    fetchStock()
  }, [product.id])

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} width="300" />
      <p>Materiał: {product.material}</p>
      <p>{product.description}</p>
      <p>Cena: {product.price} zł</p>

      <h3>Dostępność:</h3>
      {stock?.stock}
    </div>
  )
}

export default ProductClient
