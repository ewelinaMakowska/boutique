interface Route {
  title: string
  name: string
  url: string
  urlArray: string[]
  showBreadcrumbs: boolean
}

export const routesMap: Record<string, Route> = {
  "/": { 
    title: "Strona główna", 
    name: 'home',
    url: '/',
    urlArray: [],
    showBreadcrumbs: false 
  },
  "/product/dresses": { 
    title: "Sukienki", 
    name: 'dresses',
    url: '/product/dresses',
    urlArray: ['/product/dresses'],
    showBreadcrumbs: true 
  },
}
