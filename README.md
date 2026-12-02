# Reading Tracker

This is a reading tracker for book readers and lovers, that tracks the books that you've completed by title, and how many days it took to read. 

## The problem

This tool makes it easier to track and remember books you've actually finished and how long it took you to finish, so you'll know 
your progress as well as how many books you've got left to read. Makes tracking finished books easier. 

## How to run it

You need nothing installed.

1. Open the [[[live page](https://thevioletindex.github.io/job-tracker/)]
2. you'll first see a big heading in purple titled "Reading tracker"
   second you'll see a small sentence under it that basically states the purpose of the tracker.
   under that you'll see a list of book names as well as how many days it took to read.

Or click "Code", then "Download ZIP", unzip the folder, and open `index.html` in your browser.

## What it looks like when it works

```
Awaken the giant within has been completed in 30 days
Financial Feminist has been completed in 15 days
Clever Girl Finance has been completed in 10 days

3 books read
```

## How I built it

- Written in JavaScript, HTML and CSS, first as a pen on CodePen, then kept here and published with GitHub Pages.
- The data is the books i've personally read and want to read.
- A change I've made: I choose the wrong function. I added filter when it was supposed to be sort. I changed it to sort. the code
  would not work properly if i didn't do that. 
- AI use: I used AI to write one function in my code. I was having trouble figuring out how to write that specific code to connect
  my java code to my HTML so that it prints the list on the webpage. I used a previous code as a reference first to try and
  figure out how to do it on my own but was still confused. I told my AI coach what i was trying to accomplish and asked my AI coach
  to write a code line that would connect java to the HTML so that the list shows on the webpage. I tested before committing, and
  fixed a few minor errors on line 29.

## What I would change next

-Financial Feminist has been completed in 15 days
-Clever Girl Finance has been completed in 10 days
-Awaken the giant within has been completed in 30 days


## Files

- `index.html`: the page, which loads `style.css` and `script.js`
- `style.css`: style the background color, the font, and the heading font color
- `script.js`: stores and sorts the data, prints the list of books read as well as how long it too to read.
- `plan.md`: my capstone plan from the course
