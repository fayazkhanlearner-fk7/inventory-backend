const { inventory, getNextId } = require('../model/inventoryData');

function getAllItems(req, res) {
  let result = [...inventory];
  const { category, quantity, search } = req.query;

  if (category) {
    result = result.filter(
      (item) => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (quantity) {
    result = result.filter((item) => item.quantity === Number(quantity));
  }

  if (search) {
    result = result.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.status(200).json({ success: true, count: result.length, data: result });
}

// GET /api/inventory/:id
function getItemById(req, res, next) {
  const id = Number(req.params.id);
  const item = inventory.find((i) => i.id === id);

  if (!item) {
    const error = new Error(`Item with id ${id} not found.`);
    error.statusCode = 404;
    return next(error);
  }

  res.status(200).json({ success: true, data: item });
}

// POST /api/inventory
function createItem(req, res) {
  const { name, category, quantity, price } = req.body;

  const newItem = {
    id: getNextId(),
    name,
    category,
    quantity,
    price,
  };

  inventory.push(newItem);
  res.status(201).json({ success: true, message: 'Item created successfully.', data: newItem });
}

// PUT /api/inventory/:id
function updateItem(req, res, next) {
  const id = Number(req.params.id);
  const item = inventory.find((i) => i.id === id);

  if (!item) {
    const error = new Error(`Item with id ${id} not found.`);
    error.statusCode = 404;
    return next(error);
  }

  const { name, category, quantity, price } = req.body;
  item.name = name;
  item.category = category;
  item.quantity = quantity;
  item.price = price;

  res.status(200).json({ success: true, message: 'Item updated successfully.', data: item });
}

// DELETE /api/inventory/:id
function deleteItem(req, res, next) {
  const id = Number(req.params.id);
  const index = inventory.findIndex((i) => i.id === id);

  if (index === -1) {
    const error = new Error(`Item with id ${id} not found.`);
    error.statusCode = 404;
    return next(error);
  }

  const deleted = inventory.splice(index, 1);
  res.status(200).json({ success: true, message: 'Item deleted successfully.', data: deleted[0] });
}

module.exports = {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
};
