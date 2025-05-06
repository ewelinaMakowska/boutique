import ProductIndexServerPage from '../../components/product/ProductIndexServerPage'
import sortOptions from '../../config/sortOptions'

export default async function AccessoriesPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      pageTitle='Akcesoria'
      categoryId='2'
      sortOptions={sortOptions}
    />
  )
}
