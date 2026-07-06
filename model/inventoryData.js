// Array-based in-memory data store.
// No database - data resets every time the server restarts.

let inventory = [
  { id: 1, name: 'Laptop', category: 'Electronics', quantity: 10, price: 55000 },
  { id: 2, name: 'Office Chair', category: 'Furniture', quantity: 25, price: 3500 },
  { id: 3, name: 'Notebook', category: 'Stationery', quantity: 100, price: 40 },
];

// Keeps track of the next id to assign to a new item
let nextId = 4;

const getNextId = () => nextId++;

module.exports = { inventory, getNextId };
