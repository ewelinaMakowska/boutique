import ImagePlaceholder from "../ImagePlaceholder"
import CustomChip from "../CustomChip"
import styles from './ProductIllustration.module.scss'

interface ProductIllustrationProps {
  imageUrl: string | null,
  available?: boolean,
  novelty?: boolean
  width?: string | null
  hideBadges?: boolean | null
  placeholderFontSize?: string | null
}

const ProductIllustration = ({
  imageUrl,
  available,
  novelty,
  width,
  hideBadges,
  placeholderFontSize
}: ProductIllustrationProps) => {
  const innerWrapperStyles = width ? { width } : {}

    
  return (
    <div 
      className={styles['illst-wrapper']}
      >
        {(!hideBadges && !available) && <CustomChip text='Produkt wyprzedany' color='default'/>}
        {(!hideBadges && (available && novelty)) && <CustomChip text='Nowość' />}

        <div
          className={styles['illst-inner-wrapper']}
          style={innerWrapperStyles}
        >
          {imageUrl ? (
            <img 
              src={imageUrl} 
              alt="Product Photo" 
              width={width || '500'} 
            />
          ) : (
          <ImagePlaceholder 
            fontSize={placeholderFontSize}
          />)}
        </div>
      </div>
  )
}

export default ProductIllustration