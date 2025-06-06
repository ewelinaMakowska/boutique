'use client'

import { useEffect } from 'react'
import Grid from '@mui/material/Grid2'
import { FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { TextField } from '@mui/material'
import styles from './Phone.module.scss'

interface PhonePrefixSelectProps {
  handleChange: any
}

const PhonePrefixSelect = ({ handleChange } : PhonePrefixSelectProps) => {
  return (
    <FormControl className={styles['phone-prefix-wrapper']} margin="dense">
      <InputLabel id="prefix-label">Prefix</InputLabel>
      <Select
        labelId="prefix-label"
        label="Prefix"
        onChange={handleChange}
      >
        <MenuItem value="+48">+48 (Polska)</MenuItem>
        <MenuItem value="+49">+49 (Niemcy)</MenuItem>
        <MenuItem value="+44">+44 (Wielka Brytania)</MenuItem>
        <MenuItem value="+420">+420 (Czechy)</MenuItem>
        <MenuItem value="+1">+1 (USA / Kanada)</MenuItem>
      </Select>
    </FormControl>
  )
}

export default PhonePrefixSelect
