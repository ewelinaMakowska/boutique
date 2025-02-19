"use client"

import { AppBar, Toolbar, Typography, Button } from "@mui/material"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"

export default function Navbar() {
  const pathname = usePathname()
  const isHomePage = pathname === "/"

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
        color: scrolled || !isHomePage ? '#333333' : 'ffffff',
        backgroundColor: scrolled || !isHomePage ? '#ffffff' : 'transparent',
        boxShadow: scrolled ? '0px 6px 19px -11px rgba(66, 68, 90, 1)!important' : 'none',
        borderBottomColor: scrolled || !isHomePage ? 'none' : '#888888',
        borderBottomStyle: scrolled || !isHomePage ? 'none' : 'solid',
        borderBottomWidth: scrolled || !isHomePage ? '0' : '1px',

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
        <Button color="inherit">Sukienki</Button>
        <Button color="inherit">Więcej</Button>
      </Toolbar>
    </AppBar>
  )
}

