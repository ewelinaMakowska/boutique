type ProductThumbProps = {
  id: string,
  name: string,
  description: string,
  image: string,
  price: number
}


const ProductThumb = ({name, description, image, price, id}: ProductThumbProps) => {
  return (
    <div>
      <img src={image} />
      thumb
    </div>
  )
}

export default ProductThumb
