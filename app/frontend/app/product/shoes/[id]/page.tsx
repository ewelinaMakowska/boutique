import ProductServerPage from '../../../components/product/ProductServerPage'

export default function Page(props) {
  return (
    <ProductServerPage
      {...props}
      expectedCategoryId="3"
    />
  )
}