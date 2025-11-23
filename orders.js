const cuid = require('cuid')
const db = require('./db')

const Order = db.model('Order', {
  _id: { type: String, default: cuid },
  buyerEmail: { type: String, required: true },
  products: [{
    type: String,
    ref: 'Product',
    index: true,
    required: true
  }],
  status: {
    type: String,
    index: true,
    default: 'CREATED',
    enum: ['CREATED', 'PENDING', 'COMPLETED']
  }
})

/**
 * List orders
 */
async function list(options = {}) {
  const { offset = 0, limit = 25, productId, status } = options;

  const productQuery = productId ? { products: productId } : {}
  const statusQuery = status ? { status } : {}
  const query = { ...productQuery, ...statusQuery }

  const orders = await Order.find(query)
    .sort({ _id: 1 })
    .skip(offset)
    .limit(limit)

  return orders
}

/**
 * Get an order (populate products)
 */
async function getOrders(req, res, next) {
  try {
    const orders = await Orders.getAll();
    res.json(orders);
  } catch (err) {
    next(err);
  }
}


/**
 * Create an order
 */
async function create (fields) {
  const order = await new Order(fields).save()
  await order.populate('products')
  return order
}

/**
 * Edit an order
 */
async function editOrder(req, res, next) {
  try {
    const change = req.body;
    const order = await Orders.edit(req.params.id, change);
    res.json(order);
  } catch (err) {
    next(err);
  }
}


  await order.save()
  await order.populate('products')
  return order
}

/**
 * Delete an order
 */
async function deleteOrder(req, res, next) {
  try {
    await Orders.destroy(req.params.id);
    res.json({ message: "Order deleted" });
  } catch (err) {
    next(err);
  }
}


module.exports = {
  list,
  get,
  create,
  edit,
  destroy
}
