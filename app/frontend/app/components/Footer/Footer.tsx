'use client'

import { Box, Typography, IconButton, Divider } from '@mui/material'
import Grid from '@mui/material/Grid2'
import { Facebook, Twitter, Instagram } from '@mui/icons-material'
import CustomLink from '../CustomLink/CustomLink'
import styles from './Footer.module.scss'

const Footer = () => {
  return (
    <Box 
      component="footer" 
      className={styles['footer']}
    >
      <Grid 
        container 
        spacing={2}
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="h6" fontWeight="bold">
            Sklep
          </Typography>
          <Box className={styles['links-section']}>
            {['Regulamin', 'FAQ'].map((text) => (
              <CustomLink 
                key={text}
                url={`/${text.toLowerCase()}`}
                text={text}
                disabled
                className={styles['link']}
              />
            ))}
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Typography variant="h6" fontWeight="bold">
            Więcej
          </Typography>
          <Box className={styles['links-section']}>
            {['Kontakt', 'Praca'].map((text) => (
               <CustomLink 
                key={text}
                url={`/${text.toLowerCase()}`}
                text={text}
                disabled
                className={styles['link']}
              />
            ))}
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Typography 
            variant="h6" 
            fontWeight="bold"
          >
            Znajdź nas
          </Typography>
          <Box
           className={styles['icons-wrapper']}
          >
            {[
              { icon: <Facebook />, link: 'https://facebook.com' },
              { icon: <Twitter />, link: 'https://twitter.com' },
              { icon: <Instagram />, link: 'https://instagram.com' },
            ].map(({ icon, link }) => (
              <IconButton
                key={link}
                href={link}
                target="_blank"
                className={styles['icon-btn']}
                disabled
              >
                {icon}
              </IconButton>
            ))}
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.2)', my: 3 }} />

      <Box textAlign="right">
        <Typography variant="body2" sx={{ opacity: 0.6 }}>
          © {new Date().getFullYear()}
        {' '}
        Belle & Co. Wszelkie prawa zastrzeżone.
        </Typography>
        </Box>
      </Box>
      )
    }

export default Footer
