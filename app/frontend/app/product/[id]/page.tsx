import { notFound } from "next/navigation"
import { useEffect, useState } from "react"

interface Product {
  id: string
  name: string
  description: string
  image: string
  price: number
}

interface Availability {
  inStock: boolean
  quantity: number
}

const getProduct = async (id: string): Promise<Product | null> => {
  const res = await fetch(`https://api.example.com/products/${id}`, {
    next: { revalidate: 86400 }, // Odświeżanie raz dziennie (24h)
  })

  if (!res.ok) return null
  return res.json()
}

const ProductPage = async ({ params }: { params: { id: string } }) => {
  const product = await getProduct(params.id)

  if (!product) {
    return notFound()
  }

  return <ProductClient product={product} />
}

export default ProductPage
