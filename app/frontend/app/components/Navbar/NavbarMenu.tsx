'use client'

import { Button, Popover } from '@mui/material'
import { ExpandMore } from '@mui/icons-material'
import { useState } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.scss'

interface MenuConfigElement {
  type: string,
  text: string,
  href: string
}

interface MenuConfig {
  btnText: string,
  elements: Array<MenuConfigElement>
}

interface NavbarMenuProps {
  menuConfig: MenuConfig
}

export default function NavbarMenu({ menuConfig } : NavbarMenuProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const handleMouseEnter = (event: React.MouseEvent<HTMLButtonElement>) => {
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
      <Button
        onMouseEnter={handleMouseEnter}
        className={[styles['nav-link'], styles['more-btn']].join(' ')}
        color="inherit"
      >
        {menuConfig.btnText}
        <ExpandMore />
      </Button>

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
          {menuConfig.elements.map(el => {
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
