import { FormControl, InputLabel, Select, MenuItem } from "@mui/material"
import { SelectChangeEvent } from '@mui/material'
import { useLang } from '../../contexts/LangContext'
import { OptionInterface } from "../../models/ProductPattern"
import styles from './OptionSelect.module.scss'

interface SizeSelectProps {
  sizeOpts: Array<OptionInterface>
  handleSizeChoice: (event: SelectChangeEvent<unknown>) => void
  selectedSizeFromURL: string,
  color?: string | null
}

const SizeSelect = ({
  sizeOpts,
  handleSizeChoice,
  selectedSizeFromURL,
  color
}: SizeSelectProps) => {
  const lang = useLang()
  const getAvailabilityMessage = (availabilityOfOption : boolean, additionalCriterion: string | null) : string => {
    if (additionalCriterion === null) {
      return availabilityOfOption ? 'dostępny' : 'niedostępny'
    } else {
      return availabilityOfOption ? `dostępny dla koloru ${lang.t(color)}` : `niedostępny dla koloru ${lang.t(color)}`
    }
  }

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
                     { getAvailabilityMessage(opt.available, color) }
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