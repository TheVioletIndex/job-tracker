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

const completedBooks = books.filter((book) => book.completed === true);

completedBooks.sort((first, second) => second.daysToRead - first.daysToRead);

console.log(completedBooks.length);

for (const book of completedBooks) {
  console.log(`${book.name} has been completed in ${book.daysToRead}`);
}

console.log(`${books.length} has been read`);
