'use client'

import { AppBar, Toolbar, Box, Button } from '@mui/material'
import { AccountCircle, ShoppingCart } from '@mui/icons-material'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Logo from '../../assets/logo.svg'
import Link from 'next/link'

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handleScroll = (): void => setScrolled(window.scrollY > 50)

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  })

  const isHomePageAndTop = pathname === '/' && !scrolled

  return (
    <AppBar
      position="fixed"
      sx={{
        color: isHomePageAndTop ? 'ffffff' : '#333333',
        backgroundColor: isHomePageAndTop ? 'transparent' : '#ffffff',
        boxShadow: isHomePageAndTop ? 'none' : '0px 6px 19px -11px rgba(66, 68, 90, 1)!important',
        borderBottomColor: isHomePageAndTop ? '#888888' : 'none',
        borderBottomStyle: isHomePageAndTop ? 'solid' : 'none',
        borderBottomWidth: isHomePageAndTop ? '1px' : '0',
      }}
    >
      <Toolbar className="no-side-padding">
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            width: '100%',
          }}
        >
          <Link href="/">
            <Logo
              fill={isHomePageAndTop ? '#ffffff' : '#333333'}
              style={{
                height: '66px',
                marginTop: '9px',
                transform: 'scale(0.7)',
                marginLeft: '-47px',
              }}
            />
          </Link>

          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <Box>
              <Link href="" className="nav-link" color="inherit">
                Nowości
              </Link>
              <Link href="/product/dresses" className="nav-link" color="inherit">
                Sukienki
              </Link>
              <Link href="" className="nav-link" color="inherit">
                Więcej
              </Link>
            </Box>

            <Box>
              <Link href="/profile" className="nav-link" color="inherit">
                <AccountCircle className="nav-link__icon" />
              </Link>
              <Link href="/cart" className="nav-link" color="inherit">
                <ShoppingCart className="nav-link__icon" />
              </Link>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
