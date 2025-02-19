"use client"

import { AppBar, Toolbar, Typography, Button } from "@mui/material"
import { useState, useEffect } from "react"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = (): void => setScrolled(window.scrollY > 50)

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  })

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        top: 0,
        zIndex: 9,
        height: '80px',
        paddingTop: '7px',
        paddingBottom: '7px',
        transition: "all 0.3s ease-in-out",
        color: scrolled ? '#333333' : 'ffffff',
        backgroundColor: scrolled ? '#ffffff' : 'transparent',
        boxShadow: scrolled ? '0px 6px 19px -11px rgba(66, 68, 90, 1) !important' : 'none',
        borderBottom: scrolled ? 'none' : '1px solid #888888',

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

        <Button className="text-transofrm-none" color="inherit">Nowości</Button>
        <Button className="text-transofrm-none" color="inherit">Sukienki</Button>
        <Button className="text-transofrm-none" color="inherit">Więcej</Button>
      </Toolbar>
    </AppBar>
  )
}

