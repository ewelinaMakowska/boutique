"use client"

import { AppBar, Toolbar, Typography, Button } from "@mui/material"

export default function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar>
        {/* Logo */}
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Belle & Co
        </Typography>

        <Button color="inherit">Nowości</Button>
        <Button color="inherit">Ubrania</Button>
        <Button color="inherit">Więcej</Button>
      </Toolbar>
    </AppBar>
  )
}

