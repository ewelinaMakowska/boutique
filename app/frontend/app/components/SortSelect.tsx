import { FormControl, InputLabel, Select, MenuItem, useMediaQuery } from "@mui/material"

interface SortOption {
  value: string,
  text: string
}

interface SortSelectProps {
  value: string,
  defaultValue: string,
  sortOptions : Array<SortOption>
}

const intHandleSortChange = () => {

}

const SortSelect = ({
  value,
  defaultValue,
  sortOptions
}: SortSelectProps) => {
  console.log('sortOptions', sortOptions)
 
  return (
    <FormControl 
      fullWidth
    >
        <Select
          value={value}
          defaultValue={defaultValue}
          onChange={intHandleSortChange}
          displayEmpty
        >
          {
            sortOptions.map((opt, i) =>
              (<MenuItem 
                key={i}
                value={opt.value}
              >
                {opt.text}
              </MenuItem>)
    
            )
          }
        </Select>
      </FormControl>
  )
}

export default SortSelect
