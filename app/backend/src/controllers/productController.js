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

exports.getProductPatterns = async (req, res) => {
  console.log('📍 Endpoint: /productPatterns', req.query)

  let { page, limit, category_id, sort } = req.query

  const pageNumber = parseInt(page) || 1
  const pageSize = parseInt(limit) || 10
  const categoryId = parseInt(category_id) || 1

  const offset = (pageNumber - 1) * pageSize

  console.log('🛠️ Query params:', req.query)

  if (!sort) sort = 'default'

  const orderMappings = {
    default: [['createdAt', 'DESC'], ['id', 'ASC']],
    price_asc: [['price', 'ASC'], ['id', 'ASC']],
    price_desc: [['price', 'DESC'], ['id', 'ASC']],
    old_first: [['createdAt', 'ASC'], ['id', 'ASC']],
  }

  const order = orderMappings[sort]
  console.log('📋 Sortowanie:', order)

  try {
    const { count, rows } = await ProductPattern.findAndCountAll({
      where: { categoryId },
      limit: pageSize,
      offset,
      order,
    })

    console.log('pageSize', pageSize)

    const totalPages = Math.ceil(count / pageSize)

    console.log('✅ Pobrano produkty:', rows.length)

    return res.status(200).json({
      data: rows,
      pagination: {
        totalItems: count,
        totalPages,
        currentPage: pageNumber,
        pageSize,
      },
    })
  } catch (error) {
    console.error("❌ Błąd pobierania produktów:", error.message)
    return res.status(500).json({ error: 'Wystąpił błąd podczas pobierania produktów.' })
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