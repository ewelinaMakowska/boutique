"use client"

import { AppBar, Toolbar, Typography, Button } from "@mui/material"

export default function Navbar() {
  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        top: 0,
        zIndex: 9,
        backgroundColor: 'transparent',
        boxShadow: 'none',
        borderBottom: '1px solid #888888',
        height: '80px',
        paddingTop: '7px',
        paddingBottom: '7px'

      }}>
      <Toolbar>
        {/* Logo */}
        <Typography 
          variant="h6" 
          sx={{ 
            flexGrow: 1 
          }}
        >
          Belle & Co
        </Typography>

        <Button color="inherit">Nowości</Button>
        <Button color="inherit">Ubrania</Button>
        <Button color="inherit">Więcej</Button>
      </Toolbar>
    </AppBar>
  )
}

