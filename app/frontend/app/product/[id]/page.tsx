import { notFound } from "next/navigation"
import ProductClient from "../../components/ProductClient"

interface PageProps {
  params: Promise<{ id: string }>
}

interface Product {
  id: string
  name: string
  description: string
  image: string
  price: number
}

const getProduct = async (id: string): Promise<Product | null> => {
  try {
    console.log('server component: get product', process.env.NEXT_PUBLIC_API_URL)
   //const res = await api.get(`/api/products/${id}`)

   const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}`, { 
    //next: { revalidate: 86400 }
    cache: 'no-store',
  })

    if (!res.ok) return null
    return res.json()
  } catch (error) {
    console.error("Błąd pobierania produktu:", error)
    return null
  }
}

const ProductPage = async ({ params }: PageProps) => {
  const resolvedParams = await params
  const product = await getProduct(resolvedParams.id)
  if (!product) {
    return notFound()
  }

  return <ProductClient product={product} />
}

export default ProductPage
