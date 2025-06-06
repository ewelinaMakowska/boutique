'use client'

import styles from './Checkout.module.scss'
import { useEffect } from 'react'
import { Button } from '@mui/material'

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
    <Button 
      onClick={openWidget}
      variant='contained'
      disableElevation
      className={styles['choose-parcel-locker-btn']}
    >
      Wybierz paczkomat
    </Button>
  )
}

export default ParcelLockerSelector
