'use client'

import { Button, Popover } from '@mui/material'
import { useState } from 'react'
import Link from 'next/link'
import styles from './Navbar.module.scss'

export default function NavbarMenu() {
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
        Więcej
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
          <Link
            href="/product/shoes"
            className={styles['menu-link']}
            onClick={() => setAnchorEl(null)}
          >
            Buty
          </Link>
          <Link
            href="/product/accessories"
            className={styles['menu-link']}
            onClick={() => setAnchorEl(null)}
          >
            Akcesoria
          </Link>
        </div>
      </Popover>
    </div>
  )
}
