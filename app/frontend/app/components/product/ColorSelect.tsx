import { Divider, ToggleButtonGroup, ToggleButton, FormControl, InputLabel, Select, MenuItem } from "@mui/material"
import { SelectChangeEvent } from '@mui/material'
import { useLang } from '../../contexts/LangContext'

interface ColorSelectProps {
  colorOpts: Array<any>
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
        <InputLabel id="color-select">Wybierz kolor</InputLabel>
        <Select
          labelId="color-select"
          value={selectedColorFromURL || ''}
          label="Wybierz kolor"
          onChange={handleColorChoice}
        >
          {colorOpts.map((opt, i) => {
            return (
              <MenuItem value={opt.value} key={i}>
                <span>{lang.t(opt.value)}</span> 
                <span>Dostępny</span>
              </MenuItem>
            )
          })}
        </Select>
      </FormControl>
    </div>
  )
}

export default ColorSelect