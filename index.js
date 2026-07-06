require('dotenv').config();
const express = require('express');
const cors = require('cors');

const inventoryRoutes = require('./routes/inventoryRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

// Global middleware
app.use(cors());
app.use(express.json());

// Root route - simple health check
app.get('/', (req, res) => {
  res.status(200).json({ success: true, message: 'Inventory Management System API is running.' });
});

// Inventory routes
app.use('/api/inventory', inventoryRoutes);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

// Centralized error handler (must be last)
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
