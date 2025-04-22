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

const ProductPage = async ({ searchParams } : { searchParams: Promise<Record<string, unknown>>}) => {
  const initialQueryParams = await searchParams
  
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
  const { result, params }: { result: boolean; params: Record<string, unknown> } = validateAllParams(
    initialQueryParams,
    availableQueryParams,
    paramsConfig
  )

  if (!result) {
    //if result is empty it means that some params didn't pass validation
    const paramsString = makeParamsUsableInUrl(params) //corrected params
    redirect(`?${paramsString.toString()}`)
  }

  const productPattern = searchParams['id'] ? await getProductPatternInfo(searchParams['id']) : null

  if (!productPattern) return notFound()

  return (
    <ProductClientPageContainer
      productPattern={productPattern}
    />
  )
}

export default ProductPage
