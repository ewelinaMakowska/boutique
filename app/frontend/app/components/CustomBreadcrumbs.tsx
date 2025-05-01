'use client'

import { routesMap } from '../config/routes'
import { usePathname } from 'next/navigation'
import { Breadcrumbs, Link } from '@mui/material'
import Grid from '@mui/material/Grid2'

const cleanPath = (path: string) : string => {
  const segments = path.split('/').filter(Boolean)

  const cleanedSegments = segments.map(segment =>
    /^\d+$/.test(segment) ? ':id' : segment
  )

  return '/' + cleanedSegments.join('/');
} 

const CustomBreadcrumbs = () => {
  const pathname = usePathname()
  if (!pathname) return null

  const routeInfo = routesMap[cleanPath(pathname)]
  if (!routeInfo) return null

  if (routeInfo?.showBreadcrumbs) {
    return (
      <Grid size={12}>
        <Breadcrumbs aria-label="breadcrumb" className="breadcrumbs" separator="›">
          <Link underline="hover" color="inherit" href="/" className="breadcrumbs__link">
            Strona główna
          </Link>

          {routeInfo.urlArray.map((segment, i) => {
            return (
              <Link
                underline="hover"
                color="inherit"
                href={routeInfo.url}
                key={i}
                className="breadcrumbs__link"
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
