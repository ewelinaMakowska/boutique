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
      <img 
        style={{
          width: '200px'
        }}
        src={image} 
      />
    </div>
  )
}

export default ProductThumb
