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
  const productPattern = await getProductPatternInfo(resolvedParams.id)

  if (!productPattern) {
    return notFound()
  }

  return (
    <div>
      <h1>{productPattern.name}</h1>
      <img src={productPattern.image} alt={productPattern.name} width="300" />
      <p>Materiał: {productPattern.material}</p>
      <p>{productPattern.description}</p>
      <p>Cena: {productPattern.price} zł</p>
      <br/>

      <ProductClient 
        product_pattern_id={productPattern.id} 
        sizes={productPattern.sizes}
        default_color={productPattern.default_color}
      />
    </div>
  )
}

export default ProductPage
