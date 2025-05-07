import ProductIndexServerPage from '../../components/Product/ProductIndexServerPage'
import sortOptions from '../../config/sortOptions'

export default async function DressesPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      pageTitle='Sukienki'
      categoryId='1'
      sortOptions={sortOptions}
    />
  )
}
