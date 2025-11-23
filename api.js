const path = require('path')
const Products = require('./products')
const autoCatch = require('./lib/auto-catch')

/**
 * Handle the root route
 */
function handleRoot(req, res) {
  // Sends index.html from the project root
  res.sendFile(path.join(__dirname, 'index.html'))
}

/**
 * List all products
 */
async function listProducts(req, res) {
  const { offset = 0, limit = 25, tag } = req.query

  const products = await Products.list({
    offset: Number(offset),
    limit: Number(limit),
    tag
  })

  res.json(products)
}

/**
 * Get a single product
 */
async function getProduct(req, res, next) {
  const { id } = req.params
  const product = await Products.get(id)

  if (!product) return next() // product not found → 404 handler

  res.json(product)
}

/**
 * Create a new product
 */
async function createProduct(req, res) {
  console.log("Received new product:", req.body)

  const created = await Products.create(req.body)

  res.json(created)
}

/**
 * Edit an existing product
 */
async function editProduct(req, res, next) {
  const { id } = req.params
  console.log("Editing product:", id, req.body)

  const updated = await Products.edit(id, req.body)

  if (!updated) return next() // not found

  res.json(updated)
}

/**
 * Delete a product
 */
async function deleteProduct(req, res, next) {
  const { id } = req.params
  const deleted = await Products.delete(id)

  if (!deleted) return next() // not found

  res.json({ success: true })
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  editProduct,
  deleteProduct
})
