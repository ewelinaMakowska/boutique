import ProductIndexServerPage from '../../components/product/ProductIndexServerPage'
import sortOptions from '../../config/sortOptions'

export default async function ProductsPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      categoryId='999'
      pageTitle='Produkty'
      sortOptions={sortOptions}
    />
  )
}
