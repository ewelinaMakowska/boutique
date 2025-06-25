import { redirect } from 'next/navigation'
import ProductView from './ProductView'
import {
  getFiltersInfo,
  handleFiltersInfo,
  getProductPatternInfo,
  buildParamsConfig,
} from '../../utils/productPageUtils'
import { validateAllParams } from '../../utils/validations'
import ProductPattern from '../../models/ProductPattern'

interface ProductServerPageProps {
  params: Promise<Record<string, string>>
  searchParams: Promise<Record<string, string>>
  expectedCategoryId?: string
  redirectOnMismatch?: boolean
}

export default async function ProductServerPage({
  params,
  searchParams,
  expectedCategoryId,
  redirectOnMismatch = true,
}: ProductServerPageProps) {
  const initialParams = await params
  const initialQueryParams = await searchParams

  if (!initialParams.id) redirect('/')

  const filtersInfo = await getFiltersInfo(['size', 'color'])
  const filtersOpts = handleFiltersInfo(filtersInfo)
  const paramsConfig = buildParamsConfig(filtersOpts)

  const availableQueryParams = ['id', 'size', 'color']
  const validationResult = validateAllParams(
    { ...initialParams, ...initialQueryParams },
    availableQueryParams,
    paramsConfig
  )

  if (!validationResult.result) redirect('/')

  const productPatternInfo = await getProductPatternInfo(initialParams.id)
  if (!productPatternInfo) redirect('/')

  if (
    expectedCategoryId &&
    productPatternInfo.productPattern.categoryId !== expectedCategoryId &&
    redirectOnMismatch
  ) {
    redirect(`/product/${initialParams.id}`)
  }

  const productPattern = new ProductPattern(productPatternInfo)

  const selectedColor = initialQueryParams.color || null
  const selectedSize = initialQueryParams.size || null

  const currentProduct =
    productPattern.products.find((p) => {
      return (
        (!productPattern.definingAttrs.includes('color') || p.color === selectedColor) &&
        (!productPattern.definingAttrs.includes('size') || p.size === selectedSize)
      )
    }) || null

  return (
    <ProductView
      productPattern={productPattern}
      product={currentProduct}
      selectedColorFromURL={selectedColor}
      selectedSizeFromURL={selectedSize}
    />
  )
}
