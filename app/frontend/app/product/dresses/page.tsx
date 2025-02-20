import { notFound } from "next/navigation"

interface Product {
  id: string
  name: string
  price: number
}

const getDresses = async (): Promise<any | null> => {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/products/dresses`

    const res = await fetch(url, {
      //next: { revalidate: 86400 },
      cache: 'no-store',
    })
    if (!res.ok) return null
    const dresses = await res.json()
    console.log('DRESSES', dresses)
    return dresses
  } catch (error) {
    console.error("Błąd pobierania sukienek:", error)
    return null
  }
}

const DressesIndex = async () => {
  const products = await getDresses()
  console.log("Products:", products)

  if (!products || products.length === 0) {
    return notFound()
  }

  return (
    <div>
      <h1>Index sukienek</h1>
     {/*  <ul>
        {products.map((product) => (
          <li key={product.id}>
            <strong>{product.name}</strong> - {product.price} zł
          </li>
        ))}
      </ul> */}
    </div>
  )
}

export default DressesIndex
