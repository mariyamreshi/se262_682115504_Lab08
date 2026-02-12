let allBooks = [];

async function loadBooks() {
  const res = await fetch("/books");
  allBooks = await res.json();

  renderBooks(allBooks);
}

function renderBooks(books) {
  const el = document.getElementById("book-list");

  el.innerHTML = books
    .map(
      b => `
        <div>
          ${b.bookNo}. ${b.bookName}
          <button onclick="deleteBook(${b.bookNo})">Delete</button>
        </div>
      `
    )
    .join("");
}

async function deleteBook(bookNo) {
  await fetch(`/books/${bookNo}`, {
    method: "DELETE"
  });

  loadBooks();
}

function searchBooks() {
  const keyword = document
    .getElementById("search-input")
    .value
    .toLowerCase();

  const filtered = allBooks.filter(b =>
    b.bookName.toLowerCase().includes(keyword)
  );

  renderBooks(filtered);
}

window.addEventListener("DOMContentLoaded", () => {
  loadBooks();

  document
    .getElementById("search-input")
    .addEventListener("input", searchBooks);
});
