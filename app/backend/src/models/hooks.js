const Product = require("./Product")
const { updateEmptyStocks } = require('../triggers')


Product.afterUpdate(async (product) => {
  console.log('🔄 product after update hook 🔥')
  try {
    await updateEmptyStocks(product.id)
  } catch (err) {
    console.log('error hooka after update', err)
  }
})