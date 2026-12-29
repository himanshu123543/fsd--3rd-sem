const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

// Starting data
let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 75000, quantity: 10 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000, quantity: 25 },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 499, quantity: 50 },
];

let nextId = 4;

// GET all products
app.get("/products", (req, res) => {
  res.json(products);
});

// GET products by category (ye /:id se pehle hona chahiye)
app.get("/products/category/:category", (req, res) => {
  const category = req.params.category;
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );

  if (filtered.length === 0) {
    return res.status(404).json({ error: `Category '${category}' not found` });
  }
  res.json(filtered);
});

// GET one product by ID
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }
  res.json(product);
});

// POST add new product
app.post("/products", (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: "name, category, price and quantity are required",
    });
  }

  const newProduct = { id: nextId++, name, category, price, quantity };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// PUT update product
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  products[index] = { ...products[index], ...req.body, id: id };
  res.json(products[index]);
});

// DELETE product
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Product with ID ${id} not found` });
  }

  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted[0] });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});