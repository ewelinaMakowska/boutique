import ImagePlaceholder from "../ImagePlaceholder"
import CustomChip from "../CustomChip"

interface ProductIllustrationProps {
  imageUrl: string | null,
  available: boolean,
  novelty: boolean
}

const ProductIllustration = ({
  imageUrl,
  available,
  novelty
}: ProductIllustrationProps) => {

  return (
    <div style={{position: 'relative', width: '500px'}}>
      {novelty && <CustomChip text='Nowość' />}
      {!available && <CustomChip text='Brak na stanie' />}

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
    </div>

  )
}

export default ProductIllustration