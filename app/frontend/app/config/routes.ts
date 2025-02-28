import type { Metadata } from "next"

type route = {
  string: Metadata
}

export const routesMap: Record<route> = {
  "/": { 
    title: "Strona główna", 
    showBreadcrumbs: false 
  },
  "/product/dresses": { 
    title: "Sukienki", 
    showBreadcrumbs: true 
  },
}
