import { Product } from './Product'
import { ProductPattern } from './ProductPattern'
import { Category } from './Category'

export function initAssociations() {
  ProductPattern.hasMany(Product, {
    foreignKey: 'product_pattern_id',
    as: 'products',
  })

  Product.belongsTo(ProductPattern, {
    foreignKey: 'product_pattern_id',
    as: 'pattern',
  })

  Category.hasMany(Category, {
    foreignKey: 'parent_id',
    as: 'subcategories',
  })

  Category.belongsTo(Category, {
    foreignKey: 'parent_id',
    as: 'parentCategory',
  })
}
