import ProductClientPageContainer from '../../components/product/ProductClientPageContainer'
import ReqSender from '../../api/reqSender'
import { validateAllParams } from '../../utils/validations'
import { redirect } from 'next/navigation'
import { ProductPattern } from '../../models/ProductPattern'

const getProductPatternInfo = async (id: string): Promise<ProductPattern | null> => {
  try {
    const res = await ReqSender.sendGet(`products/${id}/pattern`)
    return res.data
  } catch (error) {
    console.error('Błąd pobierania modelu produktu:', error, error.details)
    return null
  }
}

const getFiltersInfo = async (names: Array<string>): Promise<any | null> => {
  const params = { name: names }

  try {
    const res = await ReqSender.sendGet('filters', params)
    return res.data
  } catch (error) {
    console.error('Błąd pobierania opcji filtrów do walidacji:', error, error.details)
    return null
  }
}

const handleFiltersInfo = (filtersInfo) => {
  if (!filtersInfo.rows.length) return

  return {
    color: filtersInfo.rows.find(r => r.name === 'color'),
    size: filtersInfo.rows.find(r => r.name === 'size')
  }
}

const ProductPage = async ({ params, searchParams } : { params: Promise<Record<string, string>>, searchParams: Promise<Record<string, string>>}) => {
  const initialParams = await params
  const initialQueryParams = await searchParams

  const allParams = {
    ...initialParams,
    ...initialQueryParams
  }
  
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

  const validationResult: { result: boolean; params: Record<string, unknown> } = validateAllParams(
    allParams,
    availableQueryParams,
    paramsConfig
  )

  if (!validationResult.result) redirect(`/`)

  console.log('pobieram dla id', initialParams.id)

  const productPattern = initialParams.id ? await getProductPatternInfo(initialParams.id) : null
  const filtersInfo = await getFiltersInfo(['size', 'color'])
  handleFiltersInfo(filtersInfo)

  return (
    <ProductClientPageContainer
      productPattern={productPattern}
    />
  )
}

export default ProductPage
