import Chip from '@mui/material/Chip'
import themeData, { additionalData } from '../data/themeData'

interface CustomChipProps {
  text: string
  color?: 'primary' | 'default' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
  sxBgColor?: string
  sxHoverColor?: string
  sxColor?: string
}

const CustomChip = ({ text, color = 'primary', sxBgColor, sxColor, sxHoverColor }: CustomChipProps) => {
  const sxBase = {
    zIndex: 2,
    position: 'absolute',
    top: '5px',
    left: '5px',
    padding: '0 10px',
    opacity: 1,
  }

  const determineSx = () => {
    if (!sxBgColor) return sxBase
    if (sxBgColor === 'primary') {
       return {
        ...sxBase,
        backgroundColor: themeData.palette.primary.main,
        color: '#ffffff',        
        '&:hover': {
          backgroundColor: additionalData.primaryHover
        },
      }
    } else if (sxBgColor) {
      return {
        ...sxBase,
        backgroundColor: sxBgColor,
        color: sxColor || '#fff',        
        '&:hover': {
          backgroundColor: sxHoverColor
        },
      }
    }
  }

  const sx = determineSx()

  return (
    <Chip
      label={text}
      color={color}
      sx={sx}
    />
  )
}
export default CustomChip
