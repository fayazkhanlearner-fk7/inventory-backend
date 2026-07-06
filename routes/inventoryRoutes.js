const express = require('express');
const router = express.Router();

const {
  getAllItems,
  getItemById,
  createItem,
  updateItem,
  deleteItem,
} = require('../controllers/inventoryController');

const validateItem = require('../middleware/validation');

// GET /api/inventory        -> get all items (supports ?category, ?quantity, ?search)
// GET /api/inventory/:id    -> get single item
// POST /api/inventory       -> create item
// PUT /api/inventory/:id    -> update item
// DELETE /api/inventory/:id -> delete item

router.get('/', getAllItems);
router.get('/:id', getItemById);
router.post('/', validateItem, createItem);
router.put('/:id', validateItem, updateItem);
router.delete('/:id', deleteItem);

module.exports = router;
