const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Starting data
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", year: 1988 },
  { id: 2, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", year: 1999 },
];
let nextId = 3;

// GET all books
app.get("/books", (req, res) => {
  res.json(books);
});

// POST add a new book
app.post("/books", (req, res) => {
  const { title, author, year } = req.body;

  if (!title || !author || !year) {
    return res.status(400).json({ error: "Title, author and year are required" });
  }

  const newBook = { id: nextId++, title, author, year: Number(year) };
  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT update book details
app.put("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found` });
  }

  const { title, author, year } = req.body;
  books[index] = {
    ...books[index],
    title: title || books[index].title,
    author: author || books[index].author,
    year: year ? Number(year) : books[index].year,
  };
  res.json(books[index]);
});

// DELETE a book
app.delete("/books/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `Book with ID ${id} not found` });
  }

  const deleted = books.splice(index, 1);
  res.json({ message: "Book deleted", book: deleted[0] });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});