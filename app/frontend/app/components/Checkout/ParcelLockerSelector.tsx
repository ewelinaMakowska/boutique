'use client'

import styles from './Checkout.module.scss'
import { useEffect } from 'react'
import { Radio, RadioGroup, FormControlLabel, FormControl } from '@mui/material'
import Grid from '@mui/material/Grid2'
import { shippingOptions } from '../../models/Order'

interface ParcelLockerSelectorProps {
  handleParcelLockerSelect: (any) => void
}

const ParcelLockerSelector = ({ handleParcelLockerSelect }: ParcelLockerSelectorProps) => {
  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://geowidget.inpost.pl/inpost-geowidget.js'
    script.async = true
    document.body.appendChild(script)
  }, [])

  const openWidget = () => {
    window.InPostGeoWidget({
      onSelect: (point) => {
        handleParcelLockerSelect(point)
      },
    })
  }
  return (
     <button onClick={openWidget}>
      Wybierz paczkomat
    </button>
  )
}

export default ParcelLockerSelector
