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
        zIndex: 2,
        position: 'absolute',
        top: '5px',
        left: '5px',
        padding: '0 10px',
        opacity: 1
      }}
    />
  )
}
export default CustomChip
