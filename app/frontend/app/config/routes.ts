import type { Metadata } from "next"

type route = {
  string: Metadata
}

export const routesMap: Record<route> = {
  "/": { 
    title: "Strona główna", 
    name: 'home',
    urlArray: [],
    showBreadcrumbs: false 
  },
  "/product/dresses": { 
    title: "Sukienki", 
    name: 'dresses',
    urlArray: ['/product/dresses'],
    showBreadcrumbs: true 
  },
}
