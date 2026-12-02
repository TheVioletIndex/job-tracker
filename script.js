// FOR EACH book on the list 
//   IF the book has been completed
//     keep the book
// SORT the kept books, longest reading time first
// FOR EACH kept book
//   PRINT "book title, has been completed, and was read in, reading time, days"
// print how many books read

const books = [
  { name: "Financial Feminist", daysToRead: 15, completed: true }, 
  { name: "Clever Girl Finance", daysToRead: 10, completed: true },
  { name: "Good To Great", daysToRead: 20, completed: false },
  { name: "Traction", daysToRead: 0, completed: false },
  { name: "Awaken the giant within", daysToRead: 30, completed: true },
  { name: "The 48 laws of power", daysToRead: 0, completed: false }
];

function isActive (books) {
  return books.completed === "true";
}

const completedBooks = books.filter((book) => book.completed === true);

completedBooks.sort((first, second) => second.daysToRead - first.daysToRead);

for (const book of completedBooks) {
  console.log(`${book.name} has been completed in ${book.daysToRead}`);
}

console.log(`${books.length} has been read`);

const bookList = document.querySelector("#book-list");
const bookCount = document.querySelector("#book-count");

function showBooks () {
  for (const book of completedBooks) {
    const item = document.createElement("li");
    item.textContent = `${book.name} has been completed in ${book.daysToRead} days`;
    bookList.append(item);
  }
  bookCount.textcontent = `${completedBooks} books to read`;
}

showBooks();
