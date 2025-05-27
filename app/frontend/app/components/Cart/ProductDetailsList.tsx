import ProductDetails from '../../models/ProductDetails'
import styles from './Cart.module.scss'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import ProductIllustration from '../Product/ProductIllustration'

interface ProductDetailsListProps {
  products: Array<ProductDetails>
}

const ProductDetailsList = ({ products }: ProductDetailsListProps) => {
  return (
    <div
      className={styles['details__wrapper']}
    >
      {products.map(p => (
        <div 
          key={p.product.id}
          className={styles['details']}
        >
          <div>
            <ProductIllustration 
              imageUrl={p.productPattern.image}
              width={'150px'}
              hideBadges={true}
              placeholderFontSize='18px'
            />
          </div>

          <div className={styles['details__data']}>
            <p>{p.productPattern.name}</p>
            <p>Rozmiar: {p.product.size}</p>
            <p>Kolor: {p.product.color}</p>
            <p>Ilość: {p.quantity}</p>
            <p>Cena:{p.price}</p>
        </div>
      </div>
      ))}
    </div>
  )
}

export default ProductDetailsList