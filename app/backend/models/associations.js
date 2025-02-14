const Product = require("./Product")
const ProductPattern = require("./ProductPattern")

ProductPattern.hasMany(Product, { foreignKey: "product_pattern_id", as: "copies" })
Product.belongsTo(ProductPattern, { foreignKey: "product_pattern_id", as: "pattern" })

module.exports = { Product, ProductPattern }
