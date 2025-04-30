import Link from 'next/link'
import MoneyDisplay from '../MoneyDisplay'
import CustomChip from '../CustomChip'
import ImagePlaceholder from '../ImagePlaceholder'

interface ProductThumbProps {
  id: string
  name: string
  image: string
  price: number
  novelty: boolean
  emptyStocks: any
}

const ProductThumb = ({ name, image, price, id, novelty, emptyStocks }: ProductThumbProps) => {
  return (
    <Link href={`${id}`} className="thumb">
      <div>
        <div style={{position: 'relative'}}>
          {novelty && <CustomChip text='Nowość' />}

          {image ? (
            <img
              style={{
                width: '300px',
            }}
              src={image}
            />) :
            <ImagePlaceholder 
              width={'300px'} 
              height={'450px'}
            />}
        </div>
        <p className="thumb__name">{name}</p>
        <p className="thumb__price">
          <MoneyDisplay amount={price} /> stocks {emptyStocks}
        </p>
      </div>
    </Link>
  )
}

export default ProductThumb
