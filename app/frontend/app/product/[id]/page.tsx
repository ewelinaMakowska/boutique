import { notFound } from "next/navigation"
import ProductClient from "../../components/product/ProductClient"

interface PageProps {
  params: Promise<{ id: string }>
}

interface Product {
  id: string
  name: string
  description: string
  image: string
  price: number,
  material: string,
  sizes: string,
  default_size: string,
  default_color: string
}

const getProductPatternInfo = async (id: string): Promise<Product | null> => {
  try {
    console.log('server component: get product', process.env.NEXT_PUBLIC_API_URL)
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}/pattern`
    console.log('url', url)
    const res = await fetch(url, { 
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
  const product = await getProductPatternInfo(resolvedParams.id)

  if (!product) {
    return notFound()
  }

  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} alt={product.name} width="300" />
      <p>Materiał: {product.material}</p>
      <p>{product.description}</p>
      <p>Cena: {product.price} zł</p>
      <br/>

      <ProductClient 
        id={product.id} 
        sizes={product.sizes}
        default_size={product.default_size}
        default_color={product.default_color}
      />
    </div>
  )
}

export default ProductPage
