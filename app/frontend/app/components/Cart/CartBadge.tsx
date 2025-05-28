'use client'

import React from 'react'
import { type RootState } from '../../store/store'
import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import Badge from '@mui/material/Badge'

interface CartBadgeProps {
  InsideIconComponent: React.ComponentType<React.SVGProps<SVGSVGElement>>,
  insideIconComponentClass?: string
}

const CartBadge = ({ InsideIconComponent, insideIconComponentClass = '' } : CartBadgeProps) => {  
  const length = useSelector((state: RootState) => state.cart.items.length)
  const [mounted, setMounted] = useState(false)
  const display = length.toString()

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted 
    ? (
    <Badge 
      badgeContent={display}
      aria-label={`Number of items in cart: ${display}`}
      color='primary'
      overlap="circular"
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
    >
      <InsideIconComponent className={insideIconComponentClass} />
    </Badge>)
    : null
}

export default CartBadge