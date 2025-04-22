interface Route {
  title: string
  name: string
  url: string
  urlArray: string[]
  showBreadcrumbs: boolean
}

interface RoutesMap {
  [routeName: string]: Route
}

export const routesMap: RoutesMap = {
  '/': {
    title: 'Strona główna',
    name: 'home',
    url: '/',
    urlArray: [],
    showBreadcrumbs: false,
  },
  '/product/dresses': {
    title: 'Sukienki',
    name: 'dresses',
    url: '/product/dresses',
    urlArray: ['/product/dresses'],
    showBreadcrumbs: true,
  },
  '/product/:id': {
    title: 'Strona produktu',
    name: 'productView',
    url: '/product/:id',
    urlArray: ['/product/:id'],
    showBreadcrumbs: true,
  },
}
