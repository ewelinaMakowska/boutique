"use client"

import { Box, Container, Grid, Typography, Link, IconButton, Divider } from "@mui/material"
import { Facebook, Twitter, Instagram } from "@mui/icons-material"

const Footer = () => {
  return (
    <Box 
      component="footer" 
      sx={{ 
        backgroundColor: "#2a2e38", 
        color: "#fff", 
        py: 4, 
        mt: 4,
        px: '24px'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold">
              O nas
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.8 }}>
              Jesteśmy nowoczesnym sklepem oferującym produkty najwyższej jakości. Dołącz do nas i odkryj nową jakość zakupów.
            </Typography>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold">
              Szybkie linki
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", mt: 1 }}>
              <Link href="/about" color="inherit" sx={{ opacity: 0.8, "&:hover": { opacity: 1 } }}>
                O nas
              </Link>
              <Link href="/shop" color="inherit" sx={{ opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Sklep
              </Link>
              <Link href="/contact" color="inherit" sx={{ opacity: 0.8, "&:hover": { opacity: 1 } }}>
                Kontakt
              </Link>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <Typography variant="h6" fontWeight="bold">
              Znajdź nas
            </Typography>
            <Box sx={{ mt: 1 }}>
              <IconButton href="https://facebook.com" target="_blank" sx={{ color: "white", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                <Facebook />
              </IconButton>
              <IconButton href="https://twitter.com" target="_blank" sx={{ color: "white", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                <Twitter />
              </IconButton>
              <IconButton href="https://instagram.com" target="_blank" sx={{ color: "white", opacity: 0.8, "&:hover": { opacity: 1 } }}>
                <Instagram />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ backgroundColor: "rgba(255,255,255,0.2)", my: 3 }} />

        <Box textAlign="center">
          <Typography variant="body2" sx={{ opacity: 0.6 }}>
            © {new Date().getFullYear()} Belle & Co. Wszelkie prawa zastrzeżone.
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}

export default Footer
