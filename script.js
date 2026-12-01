import { search, borrow } from "./search_borrow.js";

export const books = [
  { id: 1, title: "JavaScript Basics", author: "John Smith", borrowed: false },
  { id: 2, title: "Learning HTML", author: "Mary James", borrowed: false },
  { id: 3, title: "CSS Fundamentals", author: "David Cole", borrowed: true },
];

function addBook(bookData) {
  books.push(bookData);
}

addBook({
  id: books.length + 1,
  title: "HTML Basic",
  author: "John Doe",
  borrowed: false,
});

console.log("All Books");
console.table(books);

console.log(search(books, 2));
console.log(borrow(4));
