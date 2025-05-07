'use client'

import { Box, Container, Typography, Link, useMediaQuery, useTheme } from '@mui/material'
import styles from './Header.module.scss'

export default function Header() {
  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('md'))
  const heroClasses = isSmallScreen 
    ? [styles['hero__text'], styles['hero__text-mobile']] 
    : [styles['hero__text']] 
  const smallerHeroClasses = isSmallScreen 
    ? [styles['hero__text--smaller'], styles['hero__text--smaller-mobile']]
    : [styles['hero__text--smaller']]

  return (
    <Box
      className={styles['hero']}
    >
      <Container
        className={styles['hero__inner-wrapper']}
      >
        <Typography
          variant="h2"
          component="h1"
          className={heroClasses.join(' ')}
        >
          Zakochaj się w każdej sukience
        </Typography>

        <Typography
          variant="h5"
          className={smallerHeroClasses.join(' ')}
        >
          Najmodniejsze fasony, kobiece kroje i kolory sezonu — znajdź sukienkę, w której poczujesz się naprawdę sobą.
        </Typography>

        <div 
          className={styles['hero__cta-wrapper']}
        >
          <Link
            className={styles['hero__cta']}
            href="/product/dresses"
          >
            Zobacz
          </Link>
        </div>

      </Container>
    </Box>
  )
}
