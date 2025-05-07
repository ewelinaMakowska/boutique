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
    <div 
      style={{
        position: 'relative', 
        width: '500px',
        display: 'block',
        marginLeft: 'auto',
        marginRight: 'auto'    
      }}>
        {!available && <CustomChip text='Produkt wyprzedany' color='default' />}
        {available && novelty && <CustomChip text='Nowość' />}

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