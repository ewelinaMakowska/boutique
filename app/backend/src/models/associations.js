const Product = require("./Product")
const ProductPattern = require("./ProductPattern")
const Category = require('./Category')

ProductPattern.hasMany(Product, { foreignKey: "product_pattern_id", as: "copies" })
Product.belongsTo(ProductPattern, { foreignKey: "product_pattern_id", as: "pattern" })

Category.hasMany(Category, { foreignKey: 'parent_id', as: 'subcategories' })
Category.belongsTo(Category, { foreignKey: 'parent_id', as: 'parentCategory' })

module.exports = { 
  Product, 
  ProductPattern, 
  Category 
}
