import { useState } from 'react'

export function useImageFallback(src: string | null | undefined) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)

  const showImage = Boolean(src) && failedSrc !== src

  const imgProps = {
    onError: () => setFailedSrc(src ?? null),
    ref: (img: HTMLImageElement | null) => {
      if (img && img.complete && img.naturalWidth === 0) setFailedSrc(src ?? null)
    },
  }

  return { showImage, imgProps }
}
