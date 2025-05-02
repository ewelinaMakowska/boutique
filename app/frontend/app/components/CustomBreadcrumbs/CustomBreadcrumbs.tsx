'use client'

import { routesMap } from '../../config/routes'
import { usePathname } from 'next/navigation'
import { Breadcrumbs, Link } from '@mui/material'
import Grid from '@mui/material/Grid2'
import styles from './CustomBreadcrumbs.module.scss'

const abstractPath = (path: string) : string => {
  const segments = path.split('/').filter(Boolean)
  const cleanedSegments = segments.map(segment =>
    /^\d+$/.test(segment) ? ':id' : segment
  )
  return '/' + cleanedSegments.join('/');
} 

const isOriginalPathDynamic = (abstractPath : string) : boolean => {
  const segments = abstractPath.split('/').filter(Boolean)
  return segments.includes(':id')
}

const doesPathMatchPathname = (path : string, currentPathname : string, routeInfo: any) : boolean => {
  if (currentPathname === path) return true
  if (isOriginalPathDynamic(path)) return abstractPath(currentPathname) === routeInfo.url
  return false
}

const CustomBreadcrumbs = () => {
  const pathname = usePathname()
  if (!pathname) return null

  const routeInfo = routesMap[abstractPath(pathname)]
  if (!routeInfo) return null

  if (routeInfo?.showBreadcrumbs) {
    return (
      <Grid size={12}>
        <Breadcrumbs aria-label="breadcrumb" className={styles['breadcrumbs']} separator="›">
          <Link underline="hover" color="inherit" href="/" className={styles['breadcrumbs__link']}>
            Strona główna
          </Link>

          {routeInfo.urlArray.map((segment, i) => {
            return (
              <Link
                underline="hover"
                color="inherit"
                href={doesPathMatchPathname(segment, pathname, routeInfo) ? pathname : segment}
                key={i}
                className={styles['breadcrumbs__link']}
              >
                {routesMap[segment].title}
              </Link>
            )
          })}
        </Breadcrumbs>
      </Grid>
    )
  } else {
    return null
  }
}

export default CustomBreadcrumbs
