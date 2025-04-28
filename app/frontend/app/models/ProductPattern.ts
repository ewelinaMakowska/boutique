import { ProductInterface } from "./Product"

export interface ProductPatternInterface {
  id: string | null
  name: string | null
  price: number | null
  image: string | null
  description: string | null
  categoryId: string | null
  length: string | null
  material: string | null
  sizes: Array<string> | null
  colors: Array<string> | null
  defaultSize: string | number | null
  defaultColor: string | null
  emptyStocks: null | Array<string | number>
  novelty: boolean | null
}

export interface SourceObjInterface {
  data: ProductPatternInterface,
  products: Array<ProductInterface>
} 

interface sizeOpt {
  displayText: string,
  value: string,
  available: boolean
}

interface colorOpt {
  displayText: string,
  value: string,
  available: boolean
}

const setSizeOpts = (sizesFromDb: Array<string> | string) : Array<string> => {
  console.log('setSizeOpts')
  return Array.isArray(sizesFromDb) ? sizesFromDb.map(opt => ProductPattern.mapLetterSize(opt)) : [sizesFromDb]
}

export default class ProductPattern implements ProductPatternInterface {
  id: string | null
  name: string | null
  price: number | null
  image: string | null
  description: string | null
  categoryId: string | null
  length: string | null
  material: string | null
  sizes: Array<string> | null
  colors: Array<string> | null
  defaultSize: string | number | null
  defaultColor: string | null
  emptyStocks: null | Array<string | number>
  novelty: boolean | null

  products: Array<ProductInterface>

  sizeOpts: Array<string> | null
  colorOpts: Array<string> | null

  constructor (sourceObj: SourceObjInterface | null) {
    if (sourceObj) {
      Object.assign(this, sourceObj.productPattern)

      this.products = sourceObj.products
      
      this.sizeOpts = setSizeOpts(this.sizes)
      this.colorOpts = this.setColorOpts(this.colors)
      return
    }

    for (const key of Object.keys(this)) this[key] = null
    this.sizeOpts = []
    this.colorOpts = []
    this.products = []
  }

  get isEmpty () : boolean {
    return !!this.id
  }

  get hasMultipleColorOpts () : boolean {
    if (!Array.isArray(this.colorOpts)) return false
    return this.colorOpts.length > 1
  }

  get hasMultipleSizeOpts () : boolean {
    return this.sizeOpts.length > 1
  }

  get isAvailable () : boolean {
    if (!this.products.length) return false
    return !!this.products.filter(product => product.stock > 0)
  }

  get definingAttrs () {
    if (this.categoryId === '1') {
      if (this.hasMultipleColorOpts && this.hasMultipleSizeOpts) return ['color', 'size']
      if (!this.hasMultipleColorOpts && this.hasMultipleSizeOpts) return ['size']
      if (this.hasMultipleColorOpts && !this.hasMultipleSizeOpts) return ['color']
      return []
    }
  }

  availableInSize (size: string | null) : boolean {
    if (!size) return null
    if (!this.products.length) return false
    return this.products.filter(product => {
      const res = product.size === size
      return res.stock > 0
    })
  }

  availableInColor (color: string | null) : boolean {
    if (!color) return null
    if (!this.products.length) return false
    const products = this.products.filter(product => (product.color === color) && product.stock)
    return !!products.length
  }

  productOfSizeAndColor (size: string | null, color: string | null) : Product | null {
    if (!size || !color) return null
    if (!this.products.length) return null
    return this.products.filter(product => (product.size === size) && (product.color === color))
  }

  availableInSizeAndColor (size: string | null, color: string | null) : boolean | null {
    if (!size || !color) return null
    if (!this.products.length) return false

    return !!this.productOfSizeAndColor(size, color)?.stock
  }

  setColorOpts = (colorsFromDb : Array<string> | string) : Array<string> => {
    const valuesArray = Array.isArray(colorsFromDb) ? colorsFromDb : [colorsFromDb]
    return valuesArray.map(val => {
      return {
        displayText: val,
        value: val,
        available: this.availableInColor(val)
      }
    })
  }

  static get letterSizes () : Array<string> {
    return ['xxs', 'xs', 's', 'sm', 'm', 'md', 'l', 'lg', 'xl', 'xxl', 'xxl', 'xxxl', 'xxxl']
  }

  static mapLetterSize (letterSize : string | number) : string {
    if (this.letterSizes.includes(letterSize as string)) return (letterSize as string).toUpperCase() 
    return letterSize.toString()
  }
}