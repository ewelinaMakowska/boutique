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
        className={[styles['nav-link'], styles['hamburger-btn']].join(' ')}
        color="inherit"
      >
        <Menu />
      </IconButton>

      <Drawer
        anchor="left"
        open={open}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: '100vw',
            backgroundColor: 'background.paper',
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            p: 2,
          }}
        >
          <IconButton onClick={toggleDrawer(false)}>
            <Close />
          </IconButton>
        </Box>

        <Box
          className={styles['hamburger-menu-content']}
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            px: 3,
          }}
        >
          {menuConfig.map((el) => (
            <Link
              key={el.text}
              href={el.href}
              className={styles['menu-link']}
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