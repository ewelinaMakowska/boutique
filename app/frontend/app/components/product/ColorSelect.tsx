'use client'

import { FormControl, InputLabel, Select, MenuItem } from '@mui/material'
import { SelectChangeEvent } from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { OptionInterface } from '../../models/ProductPattern'
import styles from './OptionSelect.module.scss'

interface ColorSelectProps {
  colorOpts: Array<OptionInterface>
  selectedColorFromURL: string
}

const ColorSelect = ({ colorOpts, selectedColorFromURL }: ColorSelectProps) => {
  const lang = useLang()

  const handleColorChoice = (event: SelectChangeEvent<unknown>) => {
    const selectedColor = event.target.value as string

    const params = new URLSearchParams(window.location.search)
    params.set('color', selectedColor)
    params.delete('size')
    window.location.search = params.toString()
  }

  return (
    <div style={{ marginTop: '30px' }}>
      <FormControl fullWidth>
        <InputLabel id="color-select">Wybierz kolor</InputLabel>

        <Select
          labelId="color-select"
          value={selectedColorFromURL || ''}
          label="Wybierz kolor"
          onChange={handleColorChoice}
        >
          {colorOpts.map((opt, i) => (
            <MenuItem value={opt.value} key={i} disabled={!opt.available}>
              <div className={styles['option']}>
                <p className={styles['option__text']}>{lang.t(opt.value)}</p>
                <div className={styles['option__description-wrapper']}>
                  <p className={styles['option__description']}>
                    {opt.available ? 'dostępny' : 'niedostępny'}
                  </p>
                </div>
              </div>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  )
}

export default ColorSelect
