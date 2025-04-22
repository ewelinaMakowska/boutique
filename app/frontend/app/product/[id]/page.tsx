import { notFound } from 'next/navigation'
import ProductClientPageContainer from '../../components/product/ProductClientPageContainer'

interface PageProps {
  params: Promise<{ id: string }>
}

interface Product {
  id: string
  name: string
  description: string
  image: string
  price: number
  material: string
  sizes: string
  defaultColor: string
}

const getProductPatternInfo = async (id: string): Promise<Product | null> => {
  try {
    console.log('server component: get product', process.env.NEXT_PUBLIC_API_URL)
    const url = `${process.env.NEXT_PUBLIC_API_URL}/api/products/${id}/pattern`
    console.log('url', url)
    const res = await fetch(url, {
      next: { revalidate: 60 },
      //cache: 'no-store',
    })

    if (!res.ok) return null
    return res.json()
  } catch (error) {
    console.error('Błąd pobierania produktu:', error)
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
    <ProductClientPageContainer
      productPattern={productPattern}
    />
  )
}

export default ProductPage
