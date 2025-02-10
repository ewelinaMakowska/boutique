const Product = require('../models/Product')

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll()
    res.json(products)
  } catch (error) {
    console.error("❌ Błąd pobierania produktów:", error)
    res.status(500).json({ message: "Błąd serwera" })
  }
}