import { notFound } from "next/navigation"

interface Product {
  id: string
  name: string
  price: number
}

const getProducts = async (): Promise<Product[] | null> => {
  try {
    const res = await fetch("http://localhost:5000/api/products/dresses", {
      //next: { revalidate: 86400 },
      cache: "no-store",

    })
    console.log("Response status:", res.status)
    console.log("Response JSON:", await res.json())

    if (!res.ok) return null
    return res.json()
  } catch (error) {
    console.error("Błąd pobierania produktów:", error)
    return null
  }
}

const DressesIndex = async () => {
  const products = await getProducts()
  console.log("Products:", products)

  if (!products || products.length === 0) {
    return notFound()
  }

  return (
    <div>
      <h1>Index produktów</h1>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> - {product.price} zł
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DressesIndex
