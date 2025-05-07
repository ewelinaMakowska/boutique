import Chip from '@mui/material/Chip'

interface CustomChipProps {
  text: string
  color?: "primary" | "default" | "secondary" | "error" | "info" | "success" | "warning"
}

const CustomChip = ({ text, color = 'primary' }: CustomChipProps) => {
  return (
    <Chip 
      label={text}
      color={color}
      sx={{
        position: 'absolute',
        top: '5px',
        left: '5px',
        padding: '0 10px'
      }}
    />
  )
}
export default CustomChip
