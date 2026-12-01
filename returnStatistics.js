const books = [
  {
    id: 1,
    title: "JavaScript Basics",
    author: "John Smith",
    isBorrowed: false,
  },
  { id: 2, title: "Learning HTML", author: "Mary James", isBorrowed: false },
  { id: 3, title: "CSS Fundamentals", author: "David Cole", isBorrowed: true },
];

function returnBook(id) {
  const book = books.find((b) => b.id === id);

  if (!book) {
    console.log(" Book not found");
    return;
  }
  if (!book.isBorrowed) {
    console.log("ℹ This book was not borrowed");
    return;
  }

  book.isBorrowed = false;
  console.log(`You returned: "${book.title}"`);
}

// 2. CALCULATE AVAILABLE AND BORROWED
function displayStats() {
  const stats = books.reduce(
    (acc, b) => {
      b.isBorrowed ? acc.borrowed++ : acc.available++;
      return acc;
    },
    { available: 0, borrowed: 0 },
  );

  console.log(`Available: ${stats.available}`);
  console.log(` Borrowed: ${stats.borrowed}`);
  console.log(`Total: ${books.length}`);
}

// TEST
returnBook(3);
displayStats();
