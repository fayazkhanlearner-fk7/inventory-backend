function validateItem(req, res, next) {
  const { name, category, quantity, price } = req.body;

  if (!name || typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ success: false, message: 'Item name is required and must be a string.' });
  }

  if (!category || typeof category !== 'string' || category.trim() === '') {
    return res.status(400).json({ success: false, message: 'Category is required and must be a string.' });
  }

  if (quantity === undefined || typeof quantity !== 'number' || quantity < 0) {
    return res.status(400).json({ success: false, message: 'Quantity is required and must be a non-negative number.' });
  }

  if (price === undefined || typeof price !== 'number' || price < 0) {
    return res.status(400).json({ success: false, message: 'Price is required and must be a non-negative number.' });
  }

  next();
}

module.exports = validateItem;
