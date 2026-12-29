const API_URL = "/books";

const form = document.getElementById("book-form");
const bookIdInput = document.getElementById("book-id");
const titleInput = document.getElementById("title");
const authorInput = document.getElementById("author");
const yearInput = document.getElementById("year");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");
const messageEl = document.getElementById("message");
const bookList = document.getElementById("book-list");

// GET: sabhi books load karna
async function loadBooks() {
  const res = await fetch(API_URL);
  const books = await res.json();
  renderBooks(books);
}

// Books ko cards mein dikhana
function renderBooks(books) {
  bookList.innerHTML = "";

  if (books.length === 0) {
    bookList.textContent = "No books found.";
    return;
  }

  books.forEach((book) => {
    const card = document.createElement("div");
    card.className = "book-card";

    const title = document.createElement("h3");
    title.textContent = book.title;

    const author = document.createElement("p");
    author.textContent = `Author: ${book.author}`;

    const year = document.createElement("p");
    year.textContent = `Year: ${book.year}`;

    const buttons = document.createElement("div");
    buttons.className = "card-buttons";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.addEventListener("click", () => startEdit(book));

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", () => deleteBook(book.id));

    buttons.append(editBtn, deleteBtn);
    card.append(title, author, year, buttons);
    bookList.appendChild(card);
  });
}

// Form submit: naya book add ya existing book update
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const bookData = {
    title: titleInput.value.trim(),
    author: authorInput.value.trim(),
    year: yearInput.value,
  };

  const id = bookIdInput.value;

  if (id) {
    // PUT: update
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookData),
    });
    showMessage("Book updated successfully!");
  } else {
    // POST: add
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookData),
    });
    showMessage("Book added successfully!");
  }

  resetForm();
  loadBooks();
});

// Edit button: form mein book ki details bharna
function startEdit(book) {
  bookIdInput.value = book.id;
  titleInput.value = book.title;
  authorInput.value = book.author;
  yearInput.value = book.year;

  formTitle.textContent = "Edit Book";
  submitBtn.textContent = "Update Book";
  cancelBtn.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Cancel button
cancelBtn.addEventListener("click", resetForm);

function resetForm() {
  form.reset();
  bookIdInput.value = "";
  formTitle.textContent = "Add a New Book";
  submitBtn.textContent = "Add Book";
  cancelBtn.classList.add("hidden");
}

// DELETE: book delete karna
async function deleteBook(id) {
  if (!confirm("Kya aap is book ko delete karna chahte hain?")) return;

  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  showMessage("Book deleted successfully!");
  loadBooks();
}

function showMessage(text) {
  messageEl.textContent = text;
  setTimeout(() => (messageEl.textContent = ""), 3000);
}

// Page khulte hi books load karna
loadBooks();