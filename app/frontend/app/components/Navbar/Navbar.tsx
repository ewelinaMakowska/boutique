'use client'

import { AppBar, Toolbar, Box, Button, Menu, MenuItem } from '@mui/material'
import { AccountCircle, ShoppingCart } from '@mui/icons-material'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Logo from '../../../assets/logo.svg'
import Link from 'next/link'
import NavbarMenu from './NavbarMenu'
import styles from './Navbar.module.scss'

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const handleScroll = (): void => setScrolled(window.scrollY > 50)

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  })

  const isHomePageAndTop = pathname === '/' && !scrolled

  const getNavbarClasses = () : string => {
    const navbarClassesArr = [styles['navbar']]
    isHomePageAndTop 
      ? navbarClassesArr.push(styles['transparent-navbar']) 
      : navbarClassesArr.push(styles['opaque-navbar'])
    return navbarClassesArr.join(' ')
  }

  const navbarClasses = getNavbarClasses()

  const moreMenuConfig = {
    btnText: 'Więcej',
    elements: [
      {type: 'link', text: 'Buty', href: '/product/shoes'},
      {type: 'link', text: 'Akcesoria', href: '/product/accessories'}
    ]
  }

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMouseLeave = () => {
    setTimeout(() => {
      setAnchorEl(null);
    }, 200); // opóźnienie, żeby nie znikało zbyt szybko
  };

  const open = Boolean(anchorEl);

  return (
    <AppBar
      position="fixed"
      className={navbarClasses}
    >
      <Toolbar 
        className="no-side-padding"
      >
        <Box
          className={styles['inner-navbar']}
        >
          <Link href="/">
            <Logo
              fill={isHomePageAndTop ? '#ffffff' : '#333333'}
              className={styles['logo']}
            />
          </Link>

          <Box
            className={styles['right-inner-navbar']}
          >
            <Box>
              <Link href="" className={styles['nav-link']} color="inherit">
                Nowości
              </Link>
              <Link href="/product/dresses" className={styles['nav-link']} color="inherit">
                Sukienki
              </Link>

              <NavbarMenu menuConfig={moreMenuConfig} />
            </Box>

            <Box>
           {/*    <Link href="/profile" className="nav-link" color="inherit">
                <AccountCircle className="nav-link__icon" />
              </Link> */}
              <Link href="/cart" className={styles['nav-link']} color="inherit">
                <ShoppingCart className={styles['nav-link__icon']} />
              </Link>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
