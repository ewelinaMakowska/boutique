import { FormControl, InputLabel, Select, MenuItem } from "@mui/material"
import { SelectChangeEvent } from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { OptionInterface } from "../../models/ProductPattern"
import styles from './OptionSelect.module.scss'

interface ColorSelectProps {
  sizeOpts: Array<OptionInterface>
  handleSizeChoice: (event: SelectChangeEvent<unknown>) => void
  selectedSizeFromURL: string,
}

const SizeSelect = ({
  sizeOpts,
  handleSizeChoice,
  selectedSizeFromURL,
}: ColorSelectProps) => {
  const lang = useLang()

  return (     
    <div style={{marginTop: '30px'}}>
      <FormControl fullWidth>
        <InputLabel id="size-select">
          Wybierz rozmiar
        </InputLabel>
        
        <Select
          labelId="size-select"
          value={selectedSizeFromURL || ''}
          label="Wybierz rozmiar"
          onChange={handleSizeChoice}
        >
          {sizeOpts.map((opt, i) => {
            return (
              <MenuItem 
                value={opt.value.toLowerCase()} 
                key={i}
                disabled={!opt.available}
              >
                <div className={styles['option']}>
                  <p className={styles['option__text']}>
                    {opt.value}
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

export default SizeSelect