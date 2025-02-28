'use client'

import { routesMap } from "../config/routes"
import { usePathname } from "next/navigation"
import { Breadcrumbs, Link } from "@mui/material"
import Grid from "@mui/material/Grid2"

console.log(routesMap)
const CustomBreadcrumbs = () => {
  const pathname = usePathname()
  console.log('pathname', pathname)
  if (!pathname) return null

  const routeInfo = routesMap[pathname]

  if (routeInfo?.showBreadcrumbs) {
    return (
      <Grid
        size={12}
      >
        <Breadcrumbs
          aria-label="breadcrumb"
        >
          <Link
            underline="hover"
            color="inherit"
            href="/material-ui/getting-started/installation/"
          >
            Strona główna
          </Link>

          {routeInfo.urlArray.map((segment, i) => {
            return (
              <Link
                underline="hover"
                color="inherit"
                href="/material-ui/getting-started/installation/"
                key={i}
              >
                {routesMap[segment].title}
              </Link>
            )
          })
          }
        </Breadcrumbs>
      </Grid>
    )
  } else {
    return null
  }

}

export default CustomBreadcrumbs