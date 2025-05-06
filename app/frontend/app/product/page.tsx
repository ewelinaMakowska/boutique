import ProductNotFoundView from '../components/product/ProductNotFound'
import { redirect } from 'next/navigation'

interface ProductProps {
  searchParams: Promise<Record<string, string>>
}

const ProductNotFound = async ({ searchParams }: ProductProps) => {
  const initialQueryParams = await searchParams

  if (searchParams?.id) {redirect(`/product/${searchParams.id}`)}

  return (
    <ProductNotFoundView />
  )
}

export default ProductNotFound
