import { ProductInterface } from './Product'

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
  emptyStocks: string | null
  novelty: boolean | null
  products?: Array<ProductInterface>
}

export interface SourceObjInterface {
  productPattern: ProductPatternInterface
  products: Array<ProductInterface>
}

export interface OptionInterface {
  value: string
  available: boolean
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
  emptyStocks: string | null
  novelty: boolean | null

  products: Array<ProductInterface>

  sizeOpts: Array<OptionInterface> | null
  colorOpts: Array<OptionInterface> | null

  constructor(sourceObj: SourceObjInterface | null) {
    if (sourceObj) {
      Object.assign(this, sourceObj.productPattern)

      if (typeof this.sizes === 'string') {
        try {
          this.sizes = JSON.parse(this.sizes)
        } catch {}
      }
      if (typeof this.colors === 'string') {
        try {
          this.colors = JSON.parse(this.colors)
        } catch {}
      }

      this.products = sourceObj.products || []

      this.sizeOpts = this.setSizeOpts(this.sizes)
      this.colorOpts = this.setColorOpts(this.colors)
      return
    }

    for (const key of Object.keys(this)) this[key] = null
    this.sizeOpts = []
    this.colorOpts = []
    this.products = []
  }

  get isEmpty(): boolean {
    return !!this.id
  }

  get isNovelty(): boolean {
    return [1, '1', true, 'true'].includes(this.novelty)
  }

  get hasMultipleColorOpts(): boolean {
    if (!Array.isArray(this.colorOpts)) return false
    return this.colorOpts.length > 1
  }

  get hasMultipleSizeOpts(): boolean {
    if (!Array.isArray(this.sizeOpts)) return false
    return this.sizeOpts.length > 1
  }

  get isMultiSizedAndMultiColor(): boolean {
    return this.hasMultipleSizeOpts && this.hasMultipleColorOpts
  }

  get isMultiSizedAndMonoColor(): boolean {
    return this.hasMultipleSizeOpts && !this.hasMultipleColorOpts
  }

  get isMonoSizedAndMultiColor(): boolean {
    return !this.hasMultipleSizeOpts && this.hasMultipleColorOpts
  }

  get isMonoSizedAndMonoColor(): boolean {
    return !this.hasMultipleSizeOpts && !this.hasMultipleColorOpts
  }

  get isAvailable(): boolean {
    if (!this.products.length) return false
    return !!this.products.filter((product) => product.stock > 0)
  }

  get definingAttrs() {
    if (this.isMultiSizedAndMultiColor) return ['color', 'size']
    if (this.isMultiSizedAndMonoColor) return ['size']
    if (this.isMonoSizedAndMultiColor) return ['color']
    return []
  }

  priceDependentOnVariant(): boolean {
    return this.products.some((p) => p.price !== null)
  }

  variantPrice(variantId: string | null = null): number | null {
    if (!this.priceDependentOnVariant() || this.isMonoSizedAndMonoColor) return this.price

    if (!variantId) return null

    const found = this.products.find((p) => p.id === variantId)
    if (!found) return null
    if (found.price === null) return this.price
    return parseFloat(found.price)
  }

  productsOfSize(size: string | null): Array<ProductInterface> | null {
    if (!size) return null
    if (!this.products.length) return []

    return this.products.filter((product) => product.size.toLowerCase() === size.toLowerCase())
  }

  availableInSize(size: string | null): boolean | null {
    if (!size) return null
    if (!this.products.length) return false

    return this.productsOfSize(size).some((product) => product.stock > 0)
  }

  availableInColor(color: string | null): boolean | null {
    if (!color) return null
    if (!this.products.length) return false

    const products = this.products.filter((product) => product.color === color && product.stock)
    return !!products.length
  }

  productOfSizeAndColor(size: string | null, color: string | null): ProductInterface | null {
    if (!size || !color) return null
    if (!this.products.length) return null

    return this.products.find(
      (product) => product.size.toLowerCase() === size.toLowerCase() && product.color === color
    )
  }

  availableInSizeAndColor(size: string | null, color: string | null): boolean | null {
    if (!size || !color) return null
    if (!this.products.length) return false

    const product = this.productOfSizeAndColor(size, color)
    if (!product) return false

    return product.stock > 0
  }

  setColorOpts(colorsFromDb: Array<string> | string): Array<OptionInterface> {
    const valuesArray = Array.isArray(colorsFromDb) ? colorsFromDb : [colorsFromDb]
    return valuesArray.map((val) => {
      return {
        value: val,
        available: this.availableInColor(val),
      }
    })
  }

  setSizeOpts(sizesFromDb: Array<string> | string): Array<OptionInterface> {
    const valuesArray = Array.isArray(sizesFromDb)
      ? sizesFromDb.map((opt) => ProductPattern.mapLetterSize(opt))
      : [sizesFromDb]

    return valuesArray.map((val) => {
      return {
        value: val,
        available: this.availableInSize(val),
      }
    })
  }

  setSizeOptsByColor(color: string | null) {
    if (!color) return

    this.sizeOpts = this.sizeOpts.map((val) => {
      return {
        value: val.value,
        available: this.availableInSizeAndColor(val.value, color),
      }
    })
  }

  getProductByDefinitiveCriteria(
    color: string | null,
    size: string | null
  ): ProductInterface | null {
    if (!this.products.length) return null
    if (this.isMonoSizedAndMonoColor) return this.products[0]

    if (this.isMultiSizedAndMonoColor) {
      if (!size) return null
      return this.products.find((product) => product.size === size)
    }

    if (this.isMonoSizedAndMultiColor) {
      if (!color) return null
      return this.products.find((product) => product.color === color)
    }

    if (this.isMultiSizedAndMultiColor) {
      if (!color || !size) return null
      return this.products.find((product) => product.color === color && product.size === size)
    }

    return null
  }

  static get letterSizes(): Array<string> {
    return ['xxs', 'xs', 's', 'sm', 'm', 'md', 'l', 'lg', 'xl', 'xxl', 'xxl', 'xxxl', 'xxxl']
  }

  static mapLetterSize(letterSize: string | number): string {
    if (this.letterSizes.includes(letterSize as string)) return (letterSize as string).toUpperCase()
    return letterSize?.toString()
  }
}
