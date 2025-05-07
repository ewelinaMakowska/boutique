'use client'

import { Drawer, IconButton, Box } from '@mui/material'
import { Menu, Close } from '@mui/icons-material'
import { useState } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.scss'

interface MenuConfigElement {
  type: string
  text: string
  href: string
}

interface HamburgerMenuProps {
  menuConfig: Array<MenuConfigElement>
}

export default function HamburgerMenu({ menuConfig }: HamburgerMenuProps) {
  const [open, setOpen] = useState(false)

  const toggleDrawer = (state: boolean) => () => {
    setOpen(state)
  }

  return (
    <div className={styles['navbar-menu']}>
      <IconButton
        onClick={toggleDrawer(true)}
        className={[styles['nav-link'], styles['hamburger-menu__btn']].join(' ')}
        color="inherit"
      >
        <Menu />
      </IconButton>

      <Drawer
        anchor="left"
        open={open}
        onClose={toggleDrawer(false)}
        className={styles['hamburger-menu__drawer']}
        PaperProps={{
          sx: {
            width: '100vw',
            backgroundColor: 'background.paper',
          },
        }}
      >
        <Box
          className={styles['hamburger-menu__close-btn-wrapper']}
        >
          <IconButton onClick={toggleDrawer(false)}>
            <Close />
          </IconButton>
        </Box>

        <Box
          className={styles['hamburger-menu__content']}
        >
          {menuConfig.map((el) => (
            <Link
              key={el.text}
              href={el.href}
              className={styles['hamburger-menu__link']}
              onClick={toggleDrawer(false)}
            >
              {el.text}
            </Link>
          ))}
        </Box>
      </Drawer>
    </div>
  )
}