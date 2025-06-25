import ProductIndexServerPage from '../../components/ProductC/ProductIndexServerPage'
import sortOptions from '../../data/sortOptions'

export default async function ProductsPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      categoryId="999"
      pageTitle="Produkty"
      sortOptions={sortOptions}
    />
  )
}
