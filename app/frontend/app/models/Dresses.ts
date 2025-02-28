export type ProductPattern = {
  id: string,
  name: string,
  price: number,
  image: string,
  description: string,
  categoryId: string,
  length: string,
  material: string,
  sizes: Array<string | number>,
  colors: Array<string>,
  defaultSize: string | number,
  defaultColor: string | null,
  createdAt: string,
  updatedAt: string,
  emptyStocks: null | Array<string | number>,
  novelty: boolean
}

type Dresses = Array<ProductPattern>

export default Dresses