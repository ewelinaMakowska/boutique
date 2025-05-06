import ProductIndexServerPage from '../../components/product/ProductIndexServerPage'
import sortOptions from '../../config/sortOptions'

export default async function ProductsPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      pageTitle='Produkty'
      sortOptions={sortOptions}
    />
  )
}
