import { FormControl, InputLabel, Select, MenuItem } from "@mui/material"
import { SelectChangeEvent } from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { ColorOptionInterface } from "../../models/ProductPattern"
import styles from './OptionSelect.module.scss'

interface ColorSelectProps {
  colorOpts: Array<ColorOptionInterface>
  handleColorChoice: (event: SelectChangeEvent<unknown>) => void
  selectedColorFromURL: string,
}

const ColorSelect = ({
  colorOpts,
  handleColorChoice,
  selectedColorFromURL,
}: ColorSelectProps) => {
  const lang = useLang()

  return (     
    <div style={{marginTop: '30px'}}>
      <FormControl fullWidth>
        <InputLabel id="color-select">
          Wybierz kolor
        </InputLabel>
        
        <Select
          labelId="color-select"
          value={selectedColorFromURL || ''}
          label="Wybierz kolor"
          onChange={handleColorChoice}
        >
          {colorOpts.map((opt, i) => {
            return (
              <MenuItem 
                value={opt.value} 
                key={i}
                disabled={!opt.available}
              >
                <div className={styles['option']}>
                  <p className={styles['option__text']}>
                    {lang.t(opt.value)}
                  </p> 
                  <div className={styles['option__description-wrapper']}>
                    <p className={styles['option__description']}>
                      {opt.available ? 'dostępny' : 'niedostępny'}
                    </p>
                  </div>
                </div>
              </MenuItem>
            )
          })}
        </Select>
      </FormControl>
    </div>
  )
}

export default ColorSelect