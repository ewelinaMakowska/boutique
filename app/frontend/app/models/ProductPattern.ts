export interface ProductPatternInterface {
  id: string | null
  name: string | null
  price: number | null
  image: string | null
  description: string | null
  categoryId: string | null
  length: string | null
  material: string | null
  sizes: Array<string | number> | null
  colors: Array<string> | null
  defaultSize: string | number | null
  defaultColor: string | null
  emptyStocks: null | Array<string | number>
  novelty: boolean | null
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
  sizes: Array<string | number> | null
  colors: Array<string> | null
  defaultSize: string | number | null
  defaultColor: string | null
  emptyStocks: null | Array<string | number>
  novelty: boolean | null

  constructor (sourceObj: ProductPatternInterface | null) {
    if (sourceObj) {
      Object.assign(this, sourceObj)
      return
    }

    for (const key of Object.keys(this)) this[key] = null
  }

  //isReady
  //sizeOpts
  //colorOpts

  static get letterSizes () : Array<string> {
    return ['xxs', 'xs', 's', 'sm', 'm', 'md', 'l', 'lg', 'xl', 'xxl', 'xxl', 'xxxl', 'xxxl']
  }

  static mapLetterSize (letterSize : string | number) : string {
    if (this.letterSizes.includes(letterSize as string)) return (letterSize as string).toUpperCase() 
    return letterSize.toString()
  }
}