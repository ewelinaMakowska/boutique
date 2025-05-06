'use client'

import { Button, Menu, MenuItem } from '@mui/material'
import { useState, useEffect } from 'react'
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
    }, 200) // delay to prevent disappearing too quickly
  }

  const open = Boolean(anchorEl)

  return (
    <div 
      className={styles['navbar-menu']}
    >
      <Button 
        onMouseEnter={handleMouseEnter}
        className={[styles['nav-link'], styles['more-btn']].join(' ')} 
        color="inherit"
      >
        Więcej
      </Button>

      <Menu
        id="hover-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={() => setAnchorEl(null)}
        MenuListProps={{
          onMouseEnter: () => {}, //pretends closing when hovering over menu
          onMouseLeave: handleMouseLeave,
        }}
      >
        <MenuItem onClick={() => setAnchorEl(null)}>Buty</MenuItem>
        <MenuItem onClick={() => setAnchorEl(null)}>Akcesoria</MenuItem>
      </Menu>
    </div>
  )
}
