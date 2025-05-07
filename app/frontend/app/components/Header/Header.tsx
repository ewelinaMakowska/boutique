'use client'

import { Box, Container, Typography, Link } from '@mui/material'
import styles from './Header.module.scss'

export default function Header() {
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
          className={styles['hero__text']}
        >
          Zakochaj się w każdej sukience
        </Typography>

        <Typography
          variant="h5"
          className={styles['hero__text--smaller']}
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
