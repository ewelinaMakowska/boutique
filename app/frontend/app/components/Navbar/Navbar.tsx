'use client'

import { AppBar, Toolbar, Box, useMediaQuery, useTheme } from '@mui/material'
import { AccountCircle, ShoppingCart } from '@mui/icons-material'
import { useState, useEffect, useRef } from 'react'
import { useDispatch } from 'react-redux'
import { setShowCartPopover } from '../../store/cartSlice'
import { usePathname } from 'next/navigation'
import Logo from '../../../assets/logo.svg'
import Link from 'next/link'
import NavbarMenu from './NavbarMenu'
import HamburgerMenu from './HamburgerMenu'
import CartPopover from '../Cart/CartPopover'
import CartBadge from '../Cart/CartBadge'
import styles from './Navbar.module.scss'

export default function Navbar() {
  const pathname = usePathname()
  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'))
  const isExtraSmallScreen = useMediaQuery(theme.breakpoints.only('xs'))

  const [scrolled, setScrolled] = useState(false)
  const handleScroll = (): void => setScrolled(window.scrollY > 50)

  const cartPopoverAnchorRef = useRef<HTMLDivElement>(null)
  const dispatch = useDispatch()

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  })

  const isHomePageAndTop = pathname === '/' && !scrolled

  const getNavbarClasses = (): string => {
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
      { type: 'link', text: 'Buty', href: '/product/shoes' },
      { type: 'link', text: 'Akcesoria', href: '/product/accessories' },
    ],
  }

  const hamburgerMenuConfig = [
    { text: 'Nowości', type: 'link', href: '/product/all?novelties=true' },
    { text: 'Sukienki', type: 'link', href: '/product/dresses' },
    { text: 'Buty', type: 'link', href: '/product/shoes' },
    { text: 'Akcesoria', type: 'link', href: '/product/accessories' },
  ]

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const handlePopoverOpen = () => {
    dispatch(setShowCartPopover(true))
    setAnchorEl(cartPopoverAnchorRef.current)
  }
  const handlePopoverClose = () => {
    dispatch(setShowCartPopover(false))
    setAnchorEl(null)
  }
  const open = Boolean(anchorEl)

  return (
    <AppBar position="fixed" className={navbarClasses}>
      <Toolbar className="no-side-padding">
        <Box className={styles['inner-navbar']}>
          <Link href="/">
            <Logo fill={isHomePageAndTop ? '#ffffff' : '#333333'} className={styles['logo']} />
          </Link>

          <Box className={styles['right-inner-navbar']}>
            {!isSmallScreen && (
              <Box>
                <Link
                  href="/product/all?novelty=true"
                  className={styles['nav-link']}
                  color="inherit"
                >
                  Nowości
                </Link>
                <Link href="/product/dresses" className={styles['nav-link']} color="inherit">
                  Sukienki
                </Link>

                <NavbarMenu menuConfig={moreMenuConfig} />
              </Box>
            )}

            {isSmallScreen && <HamburgerMenu menuConfig={hamburgerMenuConfig} />}
            <Box>
              {/* <Link href="/profile" className="nav-link" color="inherit">
                <AccountCircle className="nav-link__icon" />
              </Link> */}

              {isExtraSmallScreen && (
                <Link href="/cart" className={styles['nav-link']} color="inherit">
                  <CartBadge
                    InsideIconComponent={ShoppingCart}
                    insideIconComponentClass={styles['nav-link__icon']}
                  />
                </Link>
              )}

              {!isExtraSmallScreen && (
                <div
                  onMouseEnter={handlePopoverOpen}
                  onMouseLeave={handlePopoverClose}
                  aria-owns={open ? 'cart-popover' : undefined}
                  aria-haspopup="true"
                  ref={cartPopoverAnchorRef}
                >
                  <div className={styles['nav-link']} color="inherit">
                    <CartBadge
                      InsideIconComponent={ShoppingCart}
                      insideIconComponentClass={styles['nav-link__icon']}
                    />
                  </div>
                  <CartPopover onClose={handlePopoverClose} anchorEl={anchorEl} />
                </div>
              )}
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
