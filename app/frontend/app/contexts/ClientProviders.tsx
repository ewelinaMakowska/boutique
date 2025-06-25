'use client'

import { ThemeProvider, createTheme } from '@mui/material/styles'
import { CacheProvider } from '@emotion/react'
import clientSideEmotionCache from '../utils/emotionCache'
import CssBaseline from '@mui/material/CssBaseline'
import { Provider } from 'react-redux'
import store from '../store/store'
import InnerClientLayout from '../InnerClientLayout'
import themeData from '../data/themeData'

export default function ClientProviders({ children }: { children: React.ReactNode }) {
  const theme = createTheme(themeData)

  return (
    <Provider store={store}>
      <CacheProvider value={clientSideEmotionCache}>
        <ThemeProvider theme={theme}>
          <>
            <CssBaseline />
            <InnerClientLayout children={children} />
          </>
        </ThemeProvider>
      </CacheProvider>
    </Provider>
  )
}
