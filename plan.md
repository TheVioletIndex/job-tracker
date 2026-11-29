create a list of books I’ve read, sorted by how long it has taken me to read them, and then tells me how many books I have left. 

Questions: 
How will I record reading time? (by the number of days its taken me to read each book)
What information should each book have? (Book title, completed or not, and number of days it took to read)
How should the books be sorted? (sorted from the longest time to the shortest time)
Should the total number of books read update automatically? (yes, everytime a new book is added)
Should uncompleted books every appear on the list? (no, uncompleted books stay off the final list)

Inputs: reading list with a the name of each book read (text), numberOfDaysRead (number), completed or not (true or false)

Steps: 
Step 1: create a list of books, only keeping the books that have been fully completed
Step 2: sort the list by, putting all the books that have taken the longest to read first
Step 3: print out one line per book, and ends with the total count of books read
Outputs: one line per book with book name, number of days it took to read, and number of books read 

Test cases: 
Financial feminist, 15 days to read, completed
Clever girl finance, 10 days to read, completed
Good to great, 20 days to read so far, not completed
Traction, 0 days to read, not completed
Awaken the giant within, 30 days to read, completed
The 48 laws of power, 0 days to read, not completed



7. Pseudocode
// FOR EACH book on the list 
//    IF the book has been completed 
//            keep the book
// SORT the kept books, longest reading time first
// FOR EACH kept book
//     PRINT “ book title, has been completed, and was read in, reading time, days”
// PRINT how many books read
