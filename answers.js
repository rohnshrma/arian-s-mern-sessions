// TASK 1 : Clean signup form
// Ask for an email. Users type messy input like "   Rohan@Gmail.COM  ".
let ans = "   Rohan@Gmail.COM  "; // prompt("Email", "name@example.com");
// Clean it (remove extra spaces, make it all lowercase) and print the clean email.
ans = ans.trim().toLowerCase();
// Then print its length.
// Hint: trim(), toLowerCase(), length
console.log(ans.length);

// TASK 2 : Email validator (basic)
// Using the clean email from Task 1, print:
//   - does it contain "@"           -> true/false
console.log("Contains exactly one @: ", ans.match(/@/g).length === 1);
//   - does it end with ".com"       -> true/false
console.log("Ends with '.com': ", ans.endsWith(".com"));
//   - the username part (before @)  -> e.g. "rohan"
console.log("Username: ", ans.split("@")[0]);
//   - the domain part  (after @)    -> e.g. "gmail.com"
console.log("Username: ", ans.split("@")[1]);
// Hint: includes(), endsWith(), indexOf("@"), slice()

// TASK 3 : Name card
// Ask for first name and last name.
let first = "rohan"; // prompt("First Name", "Roger")
let last = "sharma"; // prompt("Last Name", "Sharma")
// Print a line like : Rohan Sharma | RS | rohan.sharma@webigeeks.com
//   - full name with correct spacing
//   - initials in capitals (R and S)
//   - a company email built from lowercase first.last
console.log(`${""}`);
// Hint: template literal, charAt(0), toUpperCase(), toLowerCase()

// TASK 4 : Capitalize properly
// Ask for a city name typed carelessly ("nEW delhi" or "MUMBAI").
// Print it with only the first letter capital and the rest small -> "New delhi", "Mumbai".
// Hint: charAt(0).toUpperCase() + slice(1).toLowerCase()

// TASK 5 : Mask a phone number
// Ask for a 10 digit phone number.
// Print it as : ******3456  (only the last 4 digits visible)
// Then print it in a safe display form : 98XXXXXX56 (first 2 and last 2 visible)
// Hint: repeat(), slice(), length

// TASK 6 : Password strength report
// Ask for a password and print:
//   - its length
//   - is it at least 8 characters        -> compare with >=
//   - does it contain a digit            -> match(/\d/) is not null
//   - does it contain "@"                -> includes()
//   - the password fully masked          -> "*" repeated length times

// TASK 7 : Receipt line (aligned columns)
// You have : var item = "Coffee"; var price = "120";
// Print a receipt line exactly 24 characters wide where the item is on the left,
// dots fill the middle and the price with a rupee sign is on the right:
//   Coffee...............120
// Hint: padEnd() with "." then add the price

// TASK 8 : URL slug
// You have : var title = "  Learn JavaScript Strings In 2026  ";
// Turn it into a web link slug : learn-javascript-strings-in-2026
// Hint: trim(), toLowerCase(), split(" ").join("-")  (or replaceAll(" ", "-"))

// TASK 9 : Read a CSV row
// You have : var row = "Rohan,Sharma,24,Delhi";
// Split it and print each value on its own line as:
//   First name : Rohan
//   Last name  : Sharma
//   Age        : 24       (also print typeof it BEFORE and AFTER converting with Number())
//   City       : Delhi

// TASK 10 : File name details
// You have : var file = "profile-picture.final.PNG";
// Print:
//   - the extension in lowercase        -> "png"   (hint: lastIndexOf("."), slice(), toLowerCase())
//   - the name without the extension    -> "profile-picture.final"
//   - is it an image                    -> endsWith check on the lowercase extension

// TASK 11 : Initials from a full sentence name
// You have : var full = "mahatma karamchand gandhi";
// Print : M.K.G.
// The name has exactly 3 words, so grab them by index - no repeating needed.
// Hint: var parts = full.split(" ");  then parts[0].charAt(0).toUpperCase() + "."
//       + parts[1].charAt(0).toUpperCase() + "." + parts[2].charAt(0).toUpperCase() + "."

// TASK 12 : Reverse check (palindrome)
// Ask the user for a word ("madam", "Level", "hello").
// Clean it (lowercase), reverse it, print both and print whether they are equal.
// Hint: split("").reverse().join("") and ===

// TASK 13 : Price tag parsing
// You have : var css = "padding: 24.5px";
// Print the number 24.5 as a real number (check with typeof) and then print
// double that padding as a ready CSS value -> "49px"
// Hint: parseFloat() on the part after ": ", slice()/split(":")
