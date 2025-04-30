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

// product/dresses -> Strona główna / Sukienki
// product/dresses/id -> Strona główna / Strona produktu / Nazwa produktu
// product/id -> Strona główna / Strona produktu / Nazwa produktu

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
