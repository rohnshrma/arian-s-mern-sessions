console.log(`STRING ANSWERS`);

// TASK 1 : Clean signup form
// Ask for an email. Users type messy input like "   Rohan@Gmail.COM  ".
let email = `   Rohan@Gmail.COM  `; // prompt(`Email`, `name@example.com`);
// Clean it (remove extra spaces, make it all lowercase) and print the clean email.
email = email.trim().toLowerCase();
// Then print its length.
// Hint: trim(), toLowerCase(), length
console.log(email.length);

// TASK 2 : Email validator (basic)
// Using the clean email from Task 1, print:
//   - does it contain "@"           -> true/false
console.log(`Contains exactly one @: ${email.match(/@/g).length === 1}.`);
//   - does it end with ".com"       -> true/false
console.log(`Ends with '.com': ${email.endsWith(".com")}.`);
//   - the username part (before @)  -> e.g. "rohan"
console.log(`Username: ${email.split("@")[0]}.`);
//   - the domain part  (after @)    -> e.g. "gmail.com"
console.log(`Username: ${email.split("@")[1]}.`);
// Hint: includes(), endsWith(), indexOf("@"), slice()

// TASK 3 : Name card
// Ask for first name and last name.
let first = `rohan`; // prompt(`First Name`, `Roger`)
first = first[0].toUpperCase() + first.slice(1).toLowerCase();
let last = `sharma`; // prompt(`Last Name`, `Sharma`)
last = last[0].toUpperCase() + first.slice(1).toLowerCase();
// Print a line like : Rohan Sharma | RS | rohan.sharma@webigeeks.com
//   - full name with correct spacing
//   - initials in capitals (R and S)
//   - a company email built from lowercase first.last
console.log(`Name card: ${first} ${last} | ${first[0]}${last[0]} | ${email}`);
// Hint: template literal, charAt(0), toUpperCase(), toLowerCase()

// TASK 4 : Capitalize properly
// Ask for a city name typed carelessly ("nEW delhi" or "MUMBAI").
let city = `nEW delhi`; // prompt("City", "Toronto")
// Print it with only the first letter capital and the rest small -> "New delhi", "Mumbai".
city = city[0].toUpperCase() + city.slice(1).toLowerCase();
console.log(`City: ${city}.`);
// Hint: charAt(0).toUpperCase() + slice(1).toLowerCase()

// TASK 5 : Mask a phone number
// Ask for a 10 digit phone number.
let phone = `1234567890`; // prompt(`Phone`, `1234567890`);
// Print it as : ******3456  (only the last 4 digits visible)
console.log(
    `Phone last four digits: ${phone.slice(-4).padStart(phone.length, `*`)}`,
);
// Then print it in a safe display form : 98XXXXXX56 (first 2 and last 2 visible)
console.log(
    `Phone safe display form: ${phone.slice(0, 2)}${`X`.repeat(6)}${phone.slice(-3, -1)}`,
);
// Hint: repeat(), slice(), length

// TASK 6 : Password strength report
// Ask for a password and print:
let pass = `password1@`; //prompt(`Password`)
//   - its length
let len = pass.length;
//   - is it at least 8 characters        -> compare with >=
//   - does it contain a digit            -> match(/\d/) is not null
let dig = pass.match(/\d/) !== null;
//   - does it contain "@"                -> includes()
let at = pass.includes(`@`);
//   - the password fully masked          -> "*" repeated length times
let masked = `*`.repeat(len);

console.log(`Password details:`, {
    length: len,
    min8Char: len >= 8,
    containsDigit: dig,
    containsAtChar: at,
    password: masked,
});

// TASK 7 : Receipt line (aligned columns)
// You have : var item = "Coffee"; var price = "120";
var item = "Coffee";
var price = "120";
// Print a receipt line exactly 24 characters wide where the item is on the left,
// dots fill the middle and the price with a rupee sign is on the right:
//   Coffee...............120
// Hint: padEnd() with "." then add the price
console.log(
    `Receipt: ${item}${`.`.repeat(24 - item.length - price.length)}${price}`,
);

// TASK 8 : URL slug
// You have : var title = "  Learn JavaScript Strings In 2026  ";
var title = `  Learn JavaScript Strings In 2026  `;
// Turn it into a web link slug : learn-javascript-strings-in-2026
// Hint: trim(), toLowerCase(), split(" ").join("-")  (or replaceAll(" ", "-"))
console.log(`URL Slug: ${title.trim().toLowerCase().replaceAll(` `, `-`)}`);

// TASK 9 : Read a CSV row
// You have : var row = "Rohan,Sharma,24,Delhi"
var row = `Rohan,Sharma,24,Delhi`;
var [row1, row2, row3, row4] = [...row.split(`,`)];
// Split it and print each value on its own line as:
//   First name : Rohan
//   Last name  : Sharma
//   Age        : 24       (also print typeof it BEFORE and AFTER converting with Number())
var row3Num = Number(row3);
//   City       : Delhi

var printedCSV = `First name : ${row1}
Last name : ${row2}
Age : ${row3}
TypeOf Age: ${typeof row3}
AgeNum : ${row3Num}
TypeOf AgeNum: ${typeof row3Num}
City : ${row4}`;
console.log(printedCSV);

// TASK 10 : File name details
// You have : var file = "profile-picture.final.PNG";
var file = `profile-picture.final.PNG`;
// Print:
//   - the extension in lowercase        -> "png"   (hint: lastIndexOf("."), slice(), toLowerCase())
let ext = file.split(`.`).at(-1).toLowerCase();
//   - the name without the extension    -> "profile-picture.final"
let fileName = file.slice(0, file.lastIndexOf("."));
//   - is it an image                    -> endsWith check on the lowercase extension
let isImg = ext.endsWith(`png`) ? `is an image` : `is not an image`;

console.log(`Extension '${ext}', file name '${fileName}', ${isImg}.`);

// TASK 11 : Initials from a full sentence name
// You have : var full = "mahatma karamchand gandhi";
var full = `mahatma karamchand gandhi`;
// Print : M.K.G.
// The name has exactly 3 words, so grab them by index - no repeating needed.
// Hint: var parts = full.split(" ");  then parts[0].charAt(0).toUpperCase() + "."
//       + parts[1].charAt(0).toUpperCase() + "." + parts[2].charAt(0).toUpperCase() + "."

var initialized = ``;

full.split(` `).forEach(
    (word) => (initialized += word[0].toUpperCase() + word.slice(1) + " "),
);

console.log(initialized);

// TASK 12 : Reverse check (palindrome)
// Ask the user for a word ("madam", "Level", "hello").
let word = `Level`; // prompt(`Word`, `Madam`)
// Clean it (lowercase), reverse it, print both and print whether they are equal.
let cleanedWord = word.trim().toLowerCase();
reversedWord = cleanedWord.split(``).reverse().join(``);
isPalindrome = cleanedWord === reversedWord ? `is` : `is not`;

console.log(`'${word}' ${isPalindrome} a palindrome.`);
// Hint: split("").reverse().join("") and ===

// TASK 13 : Price tag parsing
// You have : var css = "padding: 24.5px";
var css = `padding: 24.5px`;
// Print the number 24.5 as a real number (check with typeof) and then print
let cssNum = parseFloat(css.split(`:`).at(-1));
// double that padding as a ready CSS value -> "49px"
// Hint: parseFloat() on the part after ": ", slice()/split(":")

console.log(
    `CSS Value: ${cssNum} (typeof ${typeof cssNum}). Doubled and CSS-ready: '${cssNum * 2}px'.`,
);
