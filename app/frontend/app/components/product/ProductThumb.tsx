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
    >
      <div>
        <img 
          style={{
            width: '300px'
          }}
          src={src} 
        />
        <p>{name}</p>
        <p>{price}</p>
      </div>
    </Link>
  )
}

export default ProductThumb
