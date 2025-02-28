'use client'

import { routesMap } from "../config/routes"
import { usePathname } from "next/navigation"
import { Breadcrumbs, Link } from "@mui/material"

console.log(routesMap)
const CustomBreadcrumbs = () => {
  const pathname = usePathname()
  console.log('pathname', pathname)
  if (!pathname) return null

  const routeInfo = routesMap[pathname]
  const pathSegments = pathname.split("/").filter(Boolean)

  console.log('path segments', pathSegments)

  if (routeInfo?.showBreadcrumbs) {
    return (
      <Breadcrumbs
        aria-label="breadcrumb"
      >
        {pathSegments.map((segment, i) => {
          return (
            <Link
              underline="hover"
              color="inherit"
              href="/material-ui/getting-started/installation/"
              key={i}
            >
              {segment}
            </Link>
          )
        })}
      </Breadcrumbs>
    )
  } else {
    return null
  }

}

export default CustomBreadcrumbs