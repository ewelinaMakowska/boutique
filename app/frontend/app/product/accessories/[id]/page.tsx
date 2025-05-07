import ProductServerPage from '../../../components/Product/ProductServerPage'

export default function Page(props) {
  return (
    <ProductServerPage
      {...props}
      expectedCategoryId="2"
    />
  )
}