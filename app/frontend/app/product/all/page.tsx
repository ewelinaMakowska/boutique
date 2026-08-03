import ProductIndexServerPage from '../../components/Product/ProductIndexServerPage'
import sortOptions from '../../data/sortOptions'
import { ALL_CATEGORY_ID } from '../../data/categories'

export default async function ProductsPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      categoryId={ALL_CATEGORY_ID}
      pageTitle="Produkty"
      sortOptions={sortOptions}
    />
  )
}
