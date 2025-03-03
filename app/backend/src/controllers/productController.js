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
  console.log('product index route')

  const page = parseInt(req.query.page)
  const limit = parseInt(req.query.limit) || 10
  const categoryId = parseInt(req.query.category_id) || 1

  const offset = (page - 1) * limit

  console.log('req.query', req.query)

  let order
  if (req.query.sort === 'price_asc') {
    order = [['price', 'ASC'],['id', 'ASC']]
  } else if (req.query.sort === 'price_desc') {
    order = [['price', 'DESC'],['id', 'ASC']]
  } else if (req.query.sort === 'old_first') {
    order = [['createdAt', 'ASC'],['id', 'ASC']]
  } else {
    order = [['createdAt', 'DESC'],['id', 'ASC']]
  }

  console.log('order', order, req.query.sort)

  try {
    const response = await ProductPattern.findAndCountAll({
      where: {
        categoryId,
      },
      limit,
      offset,
      order
    })

    console.log('RESPONSE', response)

    const totalPages = Math.ceil(response.count / limit)

    return res.status(200).json({
      data: response.rows,
      pagination: {
        totalItems: response.count,
        totalPages,
        currentPage: page,
        pageSize: limit,
      },
    })
  } catch (error) {
    console.error("❌ Błąd pobierania produktów:", error)
    return res.status(500).json(error)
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