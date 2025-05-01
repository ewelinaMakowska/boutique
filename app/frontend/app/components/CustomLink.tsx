'use client'

import { Link } from '@mui/material'

interface LinkProps {
  text: string,
  url: string | null
  disabled?: boolean
  styles?: Record<string, unknown>
}

const CustomLink = ({text, url, disabled, styles}: LinkProps) => {
  const intDisabled = [undefined, true].includes(disabled) || (url === null)

  const handleClick = event => {
    if (intDisabled) {
      event.preventDefault()
      console.log('disabled link clicked')
    }
  }

  return (
    <Link
      href={url}
      onClick={handleClick}
      color="inherit"
      sx={{ ...styles }}
    >
      {text}
    </Link>)          
}

export default CustomLink
