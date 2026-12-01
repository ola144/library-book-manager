import { books } from "./script.js";

export function search(x, target) {
  for (let i = 0; i < x.length; i++) {
    if (x[i].id === target) {
      return x[i];
    }
  }
  return "Book Not Found";
}

export function borrow(id) {
  const book = books.find((book) => book.id === id);

  if (!book.borrowed) {
    book.borrowed = true;
    console.log("Book Borrowed:", book);
  } else {
    console.log("Book already burrowed");
  }
}

// export default [search, borrow]
