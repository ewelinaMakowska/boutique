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
  try {
    const product = await Product.findByPk(req.params.id)
    res.json(product)
  } catch (error) {
    console.error("❌ Błąd pobierania produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}

exports.getProductStock = async (req, res) => {
  console.log('get product stock action')
  try {
    const data = await Product.findByPk(req.params.id, {
      attributes: ['stock'],
    });
    res.json(data.stock)
  } catch (error) {
    console.error("❌ Błąd pobierania stanu produktu:", error)
    res.status(500).json({ message: "Błąd serwera", error })
  }
}