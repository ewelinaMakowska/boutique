import ProductIndexServerPage from '../../components/ProductC/ProductIndexServerPage'
import sortOptions from '../../data/sortOptions'

export default async function AccessoriesPage(props) {
  return (
    <ProductIndexServerPage
      {...props}
      pageTitle="Akcesoria"
      categoryId="2"
      sortOptions={sortOptions}
    />
  )
}
