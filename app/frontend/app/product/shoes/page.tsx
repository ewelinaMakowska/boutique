import ProductIndexServerPage from '../../components/product/ProductIndexServerPage'
import sortOptions from '../../config/sortOptions'

export default async function ShoesPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      pageTitle='Buty'
      categoryId='3'
      sortOptions={sortOptions}
    />
  )
}
