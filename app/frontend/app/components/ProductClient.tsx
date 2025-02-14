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

interface Availability {
  inStock: boolean
  quantity: number
}

const ProductClient = ({ product }: { product: Product }) => {
  const [availability, setAvailability] = useState<Availability | null>(null)

  useEffect(() => {
    const fetchAvailability = async () => {
      const res = await fetch(`/api/availability/${product.id}`, {
        cache: "no-store",
      })

      if (res.ok) {
        setAvailability(await res.json())
      }
    }

    fetchAvailability()
  }, [product.id])

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} width="300" />
      <p>Materiał: {product.material}</p>
      <p>{product.description}</p>
      <p>Cena: {product.price} zł</p>

      <h3>Dostępność:</h3>
      {availability ? (
        availability.inStock ? (
          <p>✅ Na stanie ({availability.quantity} szt.)</p>
        ) : (
          <p>❌ Brak na stanie</p>
        )
      ) : (
        <p>Ładowanie dostępności...</p>
      )}
    </div>
  )
}

export default ProductClient
