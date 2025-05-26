'use server'

import ProductClientPageContainer from './ProductClientPageContainer'
import { getFiltersInfo, handleFiltersInfo, getProductPatternInfo, buildParamsConfig } from '../../utils/productPageUtils'
import { validateAllParams } from '../../utils/validations'
import { redirect } from 'next/navigation'
import ClientProviders from '../ClientProviders'

interface ProductServerPageProps {
  params: Promise<Record<string, string>>
  searchParams: Promise<Record<string, string>>
  expectedCategoryId?: string // for example 1 for dresses
  redirectOnMismatch?: boolean
}

const ProductServerPage = async ({
  params,
  searchParams,
  expectedCategoryId,
  redirectOnMismatch = true
}: ProductServerPageProps) => {
  const initialParams = await params
  const initialQueryParams = await searchParams

  const allParams = {
    ...initialParams,
    ...initialQueryParams
  }

  if (!initialParams.id) redirect(`/`)

  const filtersInfo = await getFiltersInfo(['size', 'color'])
  const filtersOpts = handleFiltersInfo(filtersInfo)

  const paramsConfig = buildParamsConfig(filtersOpts)

  const availableQueryParams = ['id', 'size', 'color']
  const validationResult = validateAllParams(allParams, availableQueryParams, paramsConfig)

  if (!validationResult.result) redirect(`/`)

  const productPatternInfo = await getProductPatternInfo(initialParams.id)
  if (!productPatternInfo) redirect(`/`)

  if (
    expectedCategoryId &&
    productPatternInfo.productPattern.categoryId !== expectedCategoryId
  ) {
    if (redirectOnMismatch) redirect(`/product/${initialParams.id}`)
  }

  return (
    <ClientProviders>
      <ProductClientPageContainer productPatternInfo={productPatternInfo} />
    </ClientProviders>
  )
}

export default ProductServerPage
