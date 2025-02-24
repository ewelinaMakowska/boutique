import Link from "next/link"

type ProductThumbProps = {
  id: string,
  name: string,
  image: string,
  price: number
}

const ProductThumb = ({name, image, price, id}: ProductThumbProps) => {
  let src = image ? image : 'https://i.imgur.com/hnXBfau.png'  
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
        <p className="thumb__price">{price} <span>zł</span></p>
      </div>
    </Link>
  )
}

export default ProductThumb
