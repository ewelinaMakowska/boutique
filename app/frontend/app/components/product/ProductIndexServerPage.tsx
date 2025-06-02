import ProductClientIndexContainer from './ProductClientIndexContainer'
import { redirect } from 'next/navigation'
import { validateAllParams, makeParamsUsableInUrl } from '../../utils/validations'
import { createFilters } from '../../factories/ProductFiltersFactory'
import ReqSender from '../../api/reqSender'
import ClientProviders from '../ClientProviders'

interface QueryParams {
  [paramName: string]: string | null
}

interface ProductIndexServerPageProps {
  searchParams: Promise<Record<string, string>>
  pageTitle: string
  categoryId?: string
  sortOptions: { value: string; text: string }[]
}

const getProducts = async (params) => {
  try {
    const res = await ReqSender.sendGet('products', params)
    return res
  } catch (error) {
    console.error('Błąd pobierania produktów:', error, error.details)
    return null
  }
}

export default async function ProductServerIndex({
  searchParams,
  pageTitle,
  categoryId,
  sortOptions,
}: ProductIndexServerPageProps) {
  const initialQueryParams: QueryParams = await searchParams

  const { filters, initialFiltersData } = await createFilters(categoryId)

  const filtersNames: string[] = filters ? filters.allFiltersNames : []
  const filtersConfig = filters?.filtersUiBase

  const paramsConfig: { [paramName: string]: { default: string; available?: string[] } } = {
    page: {
      default: '1',
    },
    sort: {
      default: '',
      available: ['', 'price_asc', 'price_desc', 'old_first', 'new_first'],
    },
    ...filtersConfig,
  }
  const availableQueryParams = ['page', 'sort', ...filtersNames]

  // validate params
  const validationResult: { result: boolean; params: QueryParams } = validateAllParams(
    initialQueryParams,
    availableQueryParams,
    paramsConfig
  )

  if (!validationResult.result) {
    //if result is empty it means that some params didn't pass validation
    const paramsString = makeParamsUsableInUrl(validationResult.params) //corrected params
    redirect(`?${paramsString.toString()}`)
  }

  const createFilterParamsFromUrl = () => {
    const urlParams = new URLSearchParams(initialQueryParams)

    const filters = {}
    for (const el of filtersNames) filters[el] = urlParams.getAll(el)

    return filters
  }

  const filterParams = createFilterParamsFromUrl()
  const queryParams: any = {
    sort: initialQueryParams.sort ? initialQueryParams.sort : '',
    page: initialQueryParams.page ? initialQueryParams.page : '1',
    limit: '12',
    ...filterParams,
  }

  if (categoryId && categoryId !== '999') queryParams.categoryId = parseInt(categoryId) //999 is a special category_id meaning all products, might as well not pass any in that case

  const initialResponse = await getProducts(queryParams)

  return (
    <ClientProviders>
      <ProductClientIndexContainer
        initialResponse={initialResponse}
        initialFiltersData={initialFiltersData}
        pageTitle={pageTitle}
        sortOptions={sortOptions}
      />
    </ClientProviders>
  )
}
