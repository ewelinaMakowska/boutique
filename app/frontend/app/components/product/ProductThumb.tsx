import Link from 'next/link'
import MoneyDisplay from '../MoneyDisplay'
import CustomChip from '../CustomChip'

interface ProductThumbProps {
  id: string
  name: string
  image: string
  price: number
  novelty: boolean
}

const ProductThumb = ({ name, image, price, id, novelty }: ProductThumbProps) => {
  const src = image ? image : 'https://i.imgur.com/eXhgvfT.png'
  return (
    <Link href={`${id}`} className="thumb">
      <div>
        <div style={{position: 'relative'}}>
          {novelty && <CustomChip text='Nowość' />}
          <img
            style={{
              width: '300px',
            }}
            src={src}
          />
        </div>
        <p className="thumb__name">{name}</p>
        <p className="thumb__price">
          <MoneyDisplay amount={price} />
        </p>
      </div>
    </Link>
  )
}

export default ProductThumb
