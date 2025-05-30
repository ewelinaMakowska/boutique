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
  const items = useSelector((state: RootState) => state.cart.items)
  const [mounted, setMounted] = useState(false)
  const numberOfPieces = items?.reduce((sum, item) => sum + item.quantity, 0)

  useEffect(() => {
    setMounted(true)
  }, [])

  return mounted 
    ? (
    <Badge 
      badgeContent={numberOfPieces}
      aria-label={`Number of products in cart: ${numberOfPieces}`}
      color='primary'
      overlap="circular"
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      sx={{
      '& .MuiBadge-badge': {
        right: '0px',
        top: '-5px',
        }
      }}
    >
      <InsideIconComponent className={insideIconComponentClass} />
    </Badge>)
    : null
}

export default CartBadge