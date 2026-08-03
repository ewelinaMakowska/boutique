'use client'

import ImagePlaceholder from '../ImagePlaceholder'
import CustomChip from '../CustomChip'
import { useImageFallback } from '../../hooks/useImageFallback'
import styles from './ProductIllustration.module.scss'

interface ProductIllustrationProps {
  imageUrl: string | null
  available?: boolean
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
  placeholderFontSize,
}: ProductIllustrationProps) => {
  const innerWrapperStyles = width ? { width } : {}
  const { showImage, imgProps } = useImageFallback(imageUrl)

  return (
    <div className={styles['illst-wrapper']}>
      {!hideBadges && !available && (
        <CustomChip text="Produkt wyprzedany" color="default" sxBgColor="primary" />
      )}
      {!hideBadges && available && novelty && <CustomChip text="Nowość" sxBgColor="primary" />}

      <div className={styles['illst-inner-wrapper']} style={innerWrapperStyles}>
        {showImage ? (
          <img src={imageUrl} alt="Product Photo" width={width || '500'} {...imgProps} />
        ) : (
          <ImagePlaceholder fontSize={placeholderFontSize} />
        )}
      </div>
    </div>
  )
}

export default ProductIllustration
