import { redirect } from 'next/navigation'
import { validateAllParams, makeParamsUsableInUrl } from '../../utils/validations'
import { createFilters } from '../../factories/ProductFiltersFactory'
import { ALL_CATEGORY_ID } from '../../data/categories'
import ReqSender from '../../api/reqSender'
import ProductIndexTemplate from './ProductIndexTemplate'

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

export default async function ProductIndexServerPage({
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
    page: { default: '1' },
    sort: { default: '', available: ['', 'price_asc', 'price_desc', 'old_first', 'new_first'] },
    ...filtersConfig,
  }
  const availableQueryParams = ['page', 'sort', ...filtersNames]

  const validationResult = validateAllParams(initialQueryParams, availableQueryParams, paramsConfig)

  if (!validationResult.result) {
    const paramsString = makeParamsUsableInUrl(validationResult.params)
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
    sort: initialQueryParams.sort || '',
    page: initialQueryParams.page || '1',
    limit: '12',
    ...filterParams,
  }
  if (categoryId && categoryId !== ALL_CATEGORY_ID)
    queryParams.categoryId = parseInt(categoryId)

  const initialResponse = await getProducts(queryParams)

  return (
    <ProductIndexTemplate
      title={pageTitle}
      products={initialResponse?.data || []}
      totalPages={initialResponse?.pagination?.totalPages || 1}
      loaded={Array.isArray(initialResponse?.data)}
      noProducts={!initialResponse?.data?.length}
      currentPage={initialQueryParams.page || '1'}
      currentSort={initialQueryParams.sort || ''}
      sortOptions={sortOptions}
      filtersData={initialFiltersData?.data}
    />
  )
}
