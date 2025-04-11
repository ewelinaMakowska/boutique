import DressesClientIndexContainer from '../../components/product/DressesClientIndexContainer'
import { redirect } from 'next/navigation'
import { validateAllParams, makeParamsUsableInUrl } from '../../utils/validations'
import { createFilters } from '../../factories/DressesFiltersFactory'
import ReqSender from '../../api/reqSender'

interface QueryParams {
  [paramName: string]: string | null
}

const getDresses = async (params: QueryParams) => {
  console.log('SERVER FETCH PRODUCTS')
  console.log('PARAMS', params)
  const queryParams = {
    ...params,
    categoryId: '1',
    limit: '12',
    sort: params.sort ? params.sort : '',
    page: params.page ? params.page : '1'
  }

  try {
    const res = await ReqSender.sendGet('products', queryParams)
    return res
  } catch (error) {
    console.error('Błąd pobierania sukienek:', error)
    return null
  }
}

export default async function DressesPage({
  searchParams,
}: {
  searchParams: Promise<QueryParams>
}) {
  const initialQueryParams: QueryParams = await searchParams

  const { filters, initialFiltersData } = await createFilters()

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
  const { result, params }: { result: boolean; params: QueryParams } = validateAllParams(
    initialQueryParams,
    availableQueryParams,
    paramsConfig
  )

  if (!result) {
    //if result is empty it means that some params didn't pass validation
    const paramsString = makeParamsUsableInUrl(params) //corrected params
    redirect(`?${paramsString.toString()}`)
  }

  const initialResponse = await getDresses(initialQueryParams)

  return (
    <DressesClientIndexContainer
      initialResponse={initialResponse}
      initialFiltersData={initialFiltersData}
    />
  )
}
