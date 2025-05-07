import Link from 'next/link'
import MoneyDisplay from '../MoneyDisplay'
import CustomChip from '../CustomChip'
import ImagePlaceholder from '../ImagePlaceholder'
import styles from './ProductThumb.module.scss'

interface ProductThumbProps {
  id: string
  categoryId: string,
  name: string
  image: string
  price: number
  novelty: boolean
  emptyStocks: string
}

const categoriesMap = {
  '1' : 'dresses',
  '2' : 'accessories',
  '3' : 'shoes'
} //todo: it would be the best to fetch it from db (on higher level of course not in every thumb)

const categoryUrlSegment = (id: string) : string => {
  const segment = categoriesMap[id]
  return segment ? segment : ''
}

const ProductThumb = ({ name, categoryId, image, price, id, novelty, emptyStocks }: ProductThumbProps) => {
  const isOutOfStock = parseInt(emptyStocks) === 1

  return (
    <Link 
      href={`${categoryUrlSegment(categoryId)}/${id}`} 
      className={styles['thumb']}
    >
      <div>
        <div 
          className={styles['image-wrapper']}
        >
          {novelty && !isOutOfStock && <CustomChip text='Nowość' />}
          {isOutOfStock && <CustomChip text='Produkt wyprzedany' color='default' />}

          {image ? (
            <div className={styles['image-wrapper']}>
              <img
                className={styles['image']}
                src={image}
              />
            </div>
            ) :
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
