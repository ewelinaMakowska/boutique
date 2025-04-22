import { notFound } from 'next/navigation'
import ProductClientPageContainer from '../../components/product/ProductClientPageContainer'
import ReqSender from '../../api/reqSender'
import { validateAllParams, makeParamsUsableInUrl } from '../../utils/validations'
import { redirect } from 'next/navigation'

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

const ProductPage = async ({ params } : { params: Promise<Record<string, unknown>>}) => {
  const initialQueryParams = await params

  console.log('initialQueryParams:', initialQueryParams)
  
  const paramsConfig: { [paramName: string]: { default: string; available?: string[] } } = {
    id: {
      default: ''
    },
    size: {
      default: '',
      available: ['xs, s, m, l, xl, xxl, xxxl', 'sm', 'md', 'lg', '32', '34', '36', '38', '40', '42', '44', '46', '48', '50']
    },
    color: {
      default: '',
      available: ['white', 'black']
    }
  }
  const availableQueryParams = ['id', 'size', 'color']

  // validate params
  const validationResult: { result: boolean; params: Record<string, unknown> } = validateAllParams(
    initialQueryParams,
    availableQueryParams,
    paramsConfig
  )

  if (!validationResult.result) {
    //przekieruj do indexu
  }

  console.log('pobieram dla id', initialQueryParams.id)

  const productPattern = await getProductPatternInfo(initialQueryParams.id)

  if (!productPattern) return notFound()

  return (
    <ProductClientPageContainer
      productPattern={productPattern}
    />
  )
}

export default ProductPage
