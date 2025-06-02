'use client'

import { ThemeProvider, createTheme } from '@mui/material/styles'
import { CacheProvider } from '@emotion/react'
import clientSideEmotionCache from '../utils/emotionCache'
import CssBaseline from '@mui/material/CssBaseline'
import { Provider } from 'react-redux'
import store from '../store/store'
import InnerClientLayout from '../InnerClientLayout'

const theme = createTheme({
  palette: {
    primary: { main: '#8200ff' },
    secondary: { main: '#dc004e' },
  },
})

export default function ClientProviders({ children }: { children: React.ReactNode }) {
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
