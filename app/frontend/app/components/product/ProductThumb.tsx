import Link from "next/link"
import MoneyDisplay from "../MoneyDisplay"

interface ProductThumbProps {
  id: string,
  name: string,
  image: string,
  price: number
}

const ProductThumb = ({name, image, price, id}: ProductThumbProps) => {
  let src = image ? image : 'https://i.imgur.com/eXhgvfT.png'  
  return (
    <Link 
      href={`${id}`} 
      className="thumb"
    >
      <div>
        <img 
          style={{
            width: '300px'
          }}
          src={src} 
        />
        <p className="thumb__name">{name}</p>
        <p className="thumb__price">
          <MoneyDisplay 
            amount={price}
          />
        </p>
      </div>
    </Link>
  )
}

export default ProductThumb
