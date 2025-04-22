import { notFound } from 'next/navigation'
import ProductClientPageContainer from '../../components/product/ProductClientPageContainer'
import ReqSender from '../../api/reqSender'

interface PageProps {
  params: Promise<{ id?: string }>
}

interface ProductPattern {
  id: string
  name: string
  description: string
  image: string
  price: number
  material: string
  sizes: string
  defaultColor: string
}

const getProductPatternInfo = async (id: string): Promise<ProductPattern | null> => {
  try {
    const res = await ReqSender.sendGet(`products/${id}/pattern`)
    console.log('res', res)
    return res
  } catch (error) {
    console.error('Błąd pobierania modelu produktu:', error, error.details)
    return null
  }
}

const ProductPage = async ({ params }: PageProps) => {
  const resolvedParams = await params
  const productPattern = await getProductPatternInfo(resolvedParams.id)

  if (!productPattern) return notFound()

  return (
    <ProductClientPageContainer
      productPattern={productPattern}
    />
  )
}

export default ProductPage
