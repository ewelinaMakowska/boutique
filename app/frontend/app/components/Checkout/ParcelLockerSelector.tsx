'use client'

import styles from './Checkout.module.scss'
import { useState, useEffect } from 'react'
import { Button } from '@mui/material'

interface ParcelLockerSelectorProps {
  handleParcelLockerSelect: (point: string) => void
}

interface Window {
  InPostGeoWidget?: (options: { onSelect: (point: any) => void }) => void
}

const ParcelLockerSelector = ({ handleParcelLockerSelect }: ParcelLockerSelectorProps) => {
  const [scriptLoaded, setScriptLoaded] = useState(false)
  const [showTestPlaceholder, setShowTestPlaceholder] = useState(false)

  useEffect(() => {
    const script = document.createElement('script')
    script.src = 'https://geowidget.inpost.pl/inpost-geowidget.js'
    script.async = true
    script.onload = () => setScriptLoaded(true)
    document.body.appendChild(script)

    return () => {
      document.body.removeChild(script)
    }
  }, [])

  const openWidget = () => {
   setShowTestPlaceholder(true)
   handleParcelLockerSelect('PNET0900')
  }

  return (
    <div style={{width: '100%'}}>
      <Button 
        onClick={openWidget}
        variant='contained'
        disableElevation
        className={styles['choose-parcel-locker-btn']}
        disabled={!scriptLoaded}
      >
        Wybierz paczkomat
      </Button>

      {showTestPlaceholder && (<div >
        Wersja testowa - wybrano paczkomat PNET0900
      </div>)}
    </div>
  )
}

export default ParcelLockerSelector
