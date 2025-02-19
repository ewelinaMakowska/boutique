const { Product, ProductPattern } = require("../models/associations")

exports.getAllProductsPatterns = async (req, res) => {
  console.log('products index route')
  try {
    const products = await ProductPattern.findAll()
    res.json(products)
  } catch (error) {
    console.error("❌ Błąd pobierania produktów:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

exports.getDresses = async (req, res) => {
  console.log('dresses index route')
  try {
    const products = await ProductPattern.findAll({
      where: {
        categoryId: 1,
      },
    })
    res.json(products)
  } catch (error) {
    console.error("❌ Błąd pobierania sukienek:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

exports.getProductPattern = async (req, res) => {
  try {
    const product = await ProductPattern.findByPk(req.params.id)
    res.json(product)
  } catch (error) {
    console.error("❌ Błąd pobierania produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

/* exports.getProductsByPattern = async (req, res) => {
  try {
    const product = await Product.findOne({
      where: { id: req.params.id },
      include: [
        {
          model: ProductPattern,
          as: 'productPatterns',
          //attributes: ['size', 'stock']
        }
      ]
    })
    return product
  } catch (error) {
    console.error("❌ Błąd pobierania produktu (by pattern):", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
} */

/* exports.getProductsByPattern = async (req, res) => {
  try {
    const product = await ProductPattern.findOne({
      where: { id: req.params.id },
        include: [
        {
          model: Product,
          as: "copies",
          attributes: ["id", "color", "size", "stock", "image"]
        } 
      ]
    })
    return product
  } catch (error) {
    console.error("❌ Błąd pobierania produktu (by pattern):", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
} */
exports.getProductStock = async (req, res) => {
  console.log('get product stock action')
  try {
    const data = await Product.findOne({
      where: {
        product_pattern_id: req.params.product_pattern_id,
        size: req.params.size,
      },
      attributes: ['stock'],
    })
    res.json(data.stock)
  } catch (error) {
    console.error("❌ Błąd pobierania stanu produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}