# Simple Inventory Management System (Backend)

A beginner-friendly **Node.js + Express** backend for managing inventory items,
using **in-memory array storage** (no database). Built for the "Full Stack
Development V8 – Assignment 12" task.

## Features
- Full CRUD for inventory items (Create, Read, Update, Delete)
- Query support: filter by `category`, filter by `quantity`, search by `name`
- Input validation middleware
- Centralized error handling middleware
- Modular folder structure (controllers, routes, middleware, model)
- Environment variables via `dotenv`
- Consistent JSON responses

## Folder Structure
```
inventory-backend/
│
├── index.js                     # Main entry point for the Express server
│
├── controllers/
│   └── inventoryController.js   # CRUD and query logic
│
├── routes/
│   └── inventoryRoutes.js       # Inventory API endpoints
│
├── middleware/
│   ├── validation.js            # Input validation middleware
│   └── errorHandler.js          # Centralized error middleware
│
├── model/
│   └── inventoryData.js         # Array-based in-memory model
│
├── .env                         # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Setup

```bash
npm install
```

Create a `.env` file (already included) with:
```
PORT=5000
```

## Run

```bash
npm run dev     # with nodemon (auto-restart)
# or
npm start       # plain node
```

Server runs at: `http://localhost:5000`

## API Endpoints

| Method | Endpoint              | Description                          |
|--------|------------------------|--------------------------------------|
| GET    | `/api/inventory`       | Get all items (supports query params)|
| GET    | `/api/inventory/:id`   | Get a single item by id              |
| POST   | `/api/inventory`       | Add a new item                       |
| PUT    | `/api/inventory/:id`   | Update an existing item              |
| DELETE | `/api/inventory/:id`   | Delete an item                       |

### Query Parameters (on `GET /api/inventory`)
| Param      | Example                         | Description                        |
|------------|----------------------------------|-------------------------------------|
| `category` | `/api/inventory?category=Electronics` | Filter items by category      |
| `quantity` | `/api/inventory?quantity=10`     | Filter items by exact quantity      |
| `search`   | `/api/inventory?search=lap`      | Search items by name (partial match)|

### Sample Request Body (POST / PUT)
```json
{
  "name": "Wireless Mouse",
  "category": "Electronics",
  "quantity": 50,
  "price": 799
}
```

### Sample Success Response
```json
{
  "success": true,
  "message": "Item created successfully.",
  "data": {
    "id": 4,
    "name": "Wireless Mouse",
    "category": "Electronics",
    "quantity": 50,
    "price": 799
  }
}
```

### Sample Error Response
```json
{
  "success": false,
  "message": "Item with id 99 not found."
}
```

## Testing the API
Use **Postman** or **Thunder Client** to test the endpoints. Import the base
URL `http://localhost:5000/api/inventory` and try each CRUD operation and
query combination listed above.

## Notes
- Data is stored in memory (`model/inventoryData.js`) and resets whenever the
  server restarts — this is expected behavior since no database is used.
- A few sample items are pre-loaded for convenience when testing.
