const express = require('express');
const app = express();

app.use(express.json()); // JSON body padhne ke liye

let items = [
  { id: 1, name: 'Pen' },
  { id: 2, name: 'Notebook' }
];

// GET - saare items
app.get('/items', (req, res) => {
  res.json(items);
});

// GET - ek item
app.get('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: 'Item nahi mila' });
  res.json(item);
});

// POST - naya item
app.post('/items', (req, res) => {
  const newItem = { id: items.length + 1, name: req.body.name };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PUT - item update
app.put('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ message: 'Item nahi mila' });
  item.name = req.body.name;
  res.json(item);
});

// DELETE - item delete
app.delete('/items/:id', (req, res) => {
  const index = items.findIndex((i) => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Item nahi mila' });
  const deleted = items.splice(index, 1);
  res.json({ message: 'Deleted', item: deleted[0] });
});

app.listen(3000, () => console.log('Server: http://localhost:3000'));