"use client"

import { Box, Container, Typography, Button } from "@mui/material"

export default function Header() {
  return (
    <Box
      sx={{
        marginTop: "-65px",
        position: "relative",
        height: "90vh",
        backgroundImage: "url('https://i.imgur.com/aYKZyZ1.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        color: "#fff",
        zIndex: -1,
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 1,
        }
      }}
    >
      <Container 
        sx={{ 
          position: "relative", 
          zIndex: 2 
        }}
      >
        <Typography 
          variant="h2" 
          component="h1" 
          className="header__large-text"
          sx={{ 
            fontWeight: "bold", 
            mb: 2,
            textAlign: 'left',
            marginTop: '100px'
          }}
        >
          Belle & Co - nowości
        </Typography>

        <Typography 
          variant="h5" 
          sx={{ 
            mb: 4,
            textAlign: 'left'
          }}
        >
          Nam condimentum accumsan gravida
        </Typography>

        <Button 
          variant="contained" 
          color="primary" 
          size="large"
          sx={{
            display: 'block',
            boxShadow: 'none',
            backgroundColor: '#190034'
          }}
        >
          Zobacz
        </Button>
      </Container>
    </Box>
  )
}
