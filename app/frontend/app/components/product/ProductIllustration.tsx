import ImagePlaceholder from "../ImagePlaceholder"
import CustomChip from "../CustomChip"
import styles from './ProductIllustration.module.scss'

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
      className={styles['illst-wrapper']}
      >
        {!available && <CustomChip text='Produkt wyprzedany' color='default' />}
        {available && novelty && <CustomChip text='Nowość' />}

        <div
          className={styles['illst-inner-wrapper']}
        >
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt="Product Photo" 
              width="500" 
            />
          ) : (<ImagePlaceholder />)}
        </div>
      </div>
  )
}

export default ProductIllustration