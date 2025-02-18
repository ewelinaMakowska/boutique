"use client"

import { Box, Container, Typography, Link, IconButton, Divider } from "@mui/material"
import Grid from "@mui/material/Grid2"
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
        px: "24px",
      }}
    >
      <Grid 
        container 
        spacing={2}
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" fontWeight="bold">
              O nas
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, opacity: 0.8 }}>
              Jesteśmy nowoczesnym sklepem oferującym produkty najwyższej jakości. 
              Dołącz do nas i odkryj nową jakość zakupów.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" fontWeight="bold">
              Szybkie linki
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", mt: 1 }}>
              {["O nas", "Sklep", "Kontakt"].map((text, index) => (
                <Link 
                  key={index} 
                  href={`/${text.toLowerCase()}`} 
                  color="inherit" 
                  sx={{ 
                    opacity: 0.8, 
                    textDecoration: 'none',
                    "&:hover": { 
                      opacity: 1, 
                      textDecoration: "none" 
                    } 
                  }}
                >
                  {text}
                </Link>
              ))}
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h6" fontWeight="bold">
              Znajdź nas
            </Typography>
            <Box sx={{ mt: 1, display: "flex", gap: 1 }}>
              {[
                { icon: <Facebook />, link: "https://facebook.com" },
                { icon: <Twitter />, link: "https://twitter.com" },
                { icon: <Instagram />, link: "https://instagram.com" },
              ].map(({ icon, link }, index) => (
                <IconButton 
                  key={index} 
                  href={link} 
                  target="_blank" 
                  sx={{ color: "white", opacity: 0.8, "&:hover": { opacity: 1 } }}
                >
                  {icon}
                </IconButton>
              ))}
            </Box>
          </Grid>
      </Grid>

      <Divider sx={{ backgroundColor: "rgba(255,255,255,0.2)", my: 3 }} />

      <Box textAlign="right">
        <Typography variant="body2" sx={{ opacity: 0.6 }}>
          © {new Date().getFullYear()} Belle & Co. Wszelkie prawa zastrzeżone.
        </Typography>
      </Box>
    </Box>   
  )
}

export default Footer
