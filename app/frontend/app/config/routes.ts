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
  '/product/dresses/:id': {
    title: 'Strona produktu',
    name: 'productView',
    url: '/product/dresses/:id',
    urlArray: ['/product/dresses', '/product/dresses/:id'],
    showBreadcrumbs: true,
  },
  '/product/accessories': {
    title: 'Akcesoria',
    name: 'accessories',
    url: '/product/accessories',
    urlArray: ['/product/accessories'],
    showBreadcrumbs: true,
  },
  '/product/accessories/:id': {
    title: 'Strona produktu',
    name: 'productView',
    url: '/product/accessories/:id',
    urlArray: ['/product/accessories', '/product/accessories/:id'],
    showBreadcrumbs: true,
  },
  '/product/shoes': {
    title: 'Buty',
    name: 'shoes',
    url: '/product/shoes',
    urlArray: ['/product/shoes'],
    showBreadcrumbs: true,
  },
  '/product/shoes/:id': {
    title: 'Strona produktu',
    name: 'productView',
    url: '/product/shoes/:id',
    urlArray: ['/product/shoes', '/product/shoes/:id'],
    showBreadcrumbs: true,
  },
  '/product/all': {
    title: 'Produkty',
    name: 'all',
    url: '/product/all',
    urlArray: ['/product/all'],
    showBreadcrumbs: true,
  },
  '/product/all/:id': {
    title: 'Strona produktu',
    name: 'productView',
    url: '/product/all/:id',
    urlArray: ['/product/all', '/product/all/:id'],
    showBreadcrumbs: true,
  },
}
