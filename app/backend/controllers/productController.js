const Product = require('../models/Product')

exports.getAllProducts = async (req, res) => {
  console.log('products index route')
  try {
    const products = await Product.findAll()
    res.json(products)
  } catch (error) {
    console.error("❌ Błąd pobierania produktów:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

exports.getProduct = async (req, res) => {
  console.log('PRODUCT CONTROLLER')
  try {
    const product = await Product.findByPk(req.params.id)
    console.log('req.params.id', req.params.id)
    res.json(product)
  } catch (error) {
    console.error("❌ Błąd pobierania produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}