import ProductIndexServerPage from '../../components/Product/ProductIndexServerPage'
import sortOptions from '../../data/sortOptions'

export default async function ShoesPage(props) {
  return (
    <ProductIndexServerPage {...props} pageTitle="Buty" categoryId="3" sortOptions={sortOptions} />
  )
}
