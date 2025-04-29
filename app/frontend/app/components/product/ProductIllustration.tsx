import ImagePlaceholder from "../ImagePlaceholder"

interface ProductIllustrationProps {
  imageUrl: string | null,
  available: boolean,
  new: boolean
}

const ProductIllustration = ({
  imageUrl,
}: ProductIllustrationProps) => {

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {imageUrl ? (
        <img 
          src={imageUrl} 
          alt="Product Photo" 
          width="500" 
        />
      ) : (
        <ImagePlaceholder />
      )}
    </div>
  )
}

export default ProductIllustration