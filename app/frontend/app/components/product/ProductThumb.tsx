import Link from 'next/link'
import MoneyDisplay from '../MoneyDisplay'
import CustomChip from '../CustomChip'
import ImagePlaceholder from '../ImagePlaceholder'
import styles from './ProductThumb.module.scss'

interface ProductThumbProps {
  id: string
  name: string
  image: string
  price: number
  novelty: boolean
  emptyStocks: string
}

const ProductThumb = ({ name, image, price, id, novelty, emptyStocks }: ProductThumbProps) => {
  const isOutOfStock = parseInt(emptyStocks) === 1

  return (
    <Link href={`${id}`} className={styles['thumb']}>
      <div>
        <div style={{position: 'relative'}}>
          {novelty && !isOutOfStock && <CustomChip text='Nowość' />}
          {isOutOfStock && <CustomChip text='Produkt wyprzedany' color="#bcc2e3"/>}

          <div>

          </div>

          {image ? (
            <img
              style={{
                width: '350px',
            }}
              src={image}
            />) :
            <ImagePlaceholder 
              width={'350px'} 
              height={'450px'}
            />}
        </div>
        <p className={styles['thumb__name']}>{name}</p>
        <p className={styles['thumb__price']}>
          <MoneyDisplay amount={price} />
        </p>
      </div>
    </Link>
  )
}

export default ProductThumb
