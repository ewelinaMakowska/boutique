'use client'

import { Box, Container, Typography, Button } from '@mui/material'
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
          Belle & Co - nowości
        </Typography>

        <Typography
          variant="h5"
          className={styles['hero__text--smaller']}
        >
          Nam condimentum accumsan gravida
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          className={styles['hero__cta']}
        >
          Zobacz
        </Button>
      </Container>
    </Box>
  )
}
