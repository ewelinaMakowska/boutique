'use client'

import { Popover, IconButton } from '@mui/material'
import { Menu } from '@mui/icons-material'
import { useState } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.scss'

interface MenuConfigElement {
  type: string,
  text: string,
  href: string
}

interface HamburgerMenuProps {
  menuConfig: Array<MenuConfigElement>
}

export default function HamburgerMenu({ menuConfig } : HamburgerMenuProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMouseLeave = () => {
    setTimeout(() => {
      setAnchorEl(null)
    }, 200)
  }

  const open = Boolean(anchorEl)

  return (
    <div className={styles['navbar-menu']}>
      <IconButton
        onClick={handleClick}
        className={[styles['nav-link'], styles['more-btn']].join(' ')}
        color="inherit"
      >
        <Menu />
      </IconButton>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
        PaperProps={{
          onMouseEnter: () => {},
          onMouseLeave: handleMouseLeave,
          className: styles['popover-menu'],
        }}
      >
        <div className={styles['popover-content']}>
          {menuConfig.map(el => {
            return (
              <Link
                key={el.text}
                href={el.href}
                className={styles['menu-link']}
                onClick={() => setAnchorEl(null)}
              >
                {el.text}
              </Link>
            )
          })}
        </div>
      </Popover>
    </div>
  )
}
