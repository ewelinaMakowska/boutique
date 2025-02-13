import { notFound } from "next/navigation"
import ProductClient from "../../components/ProductClient"
import api from "../../../services/axiosConfig"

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

const getProduct = async (id: number): Promise<Product | null> => {
  try {
    console.log('GETProduct SERVER COMPONENT FN', process.env.NEXT_PUBLIC_API_URL)
    const res = await api.get(`/api/products/${id}`)

 /*    const res = await fetch(`http://localhost:5000/api/products/${id}`, {
      next: { revalidate: 86400 },
    }) */

    if (!res.status) return null
    return res.data
  } catch (error) {
    console.error("Błąd pobierania produktu:", error)
    return null
  }
}

const ProductPage = async ({ params }: PageProps) => {
  const resolvedParams = await params
  console.log('resolvedParams', resolvedParams)
  const product = await getProduct(resolvedParams.id)

  if (!product) {
    return notFound()
  }

  return <ProductClient product={product} />
}

export default ProductPage
