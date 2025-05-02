'use client'

import { Link } from '@mui/material'
import modStyles from './CustomLink.module.scss'

interface LinkProps {
  text: string,
  url: string | null
  disabled?: boolean
  styles?: Record<string, unknown>
  className?: string
}

const CustomLink = ({text, url, disabled, styles, className}: LinkProps) => {
  const intDisabled = [undefined, true].includes(disabled) || (url === null)

  const getClassNames = (disabled: boolean, classesFromParent: string | null) : string => {
    const classesArray = []
    if (disabled) classesArray.push(modStyles['disabled-link'])
    if (className) classesArray.push(className)
    return classesArray.join(' ')
  }

  const handleClick = event => {
    if (intDisabled) {
      event.preventDefault()
      console.log('disabled link clicked')
    }
  }

  const classNames = getClassNames(intDisabled, className)

  return (
    <Link
      href={url}
      onClick={handleClick}
      color="inherit"
      sx={{ ...styles }}
      className={classNames}
    >
      {text}
    </Link>)          
}

export default CustomLink
