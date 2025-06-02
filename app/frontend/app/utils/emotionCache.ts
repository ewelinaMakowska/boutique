'use client'

import createCache from '@emotion/cache'

export function createEmotionCache() {
  return createCache({ key: 'css', prepend: true })
}

const clientSideEmotionCache = createEmotionCache()

export default clientSideEmotionCache
