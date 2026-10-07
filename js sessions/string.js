// # String
// a sequence of characters(alphabets, numbers, special symbols and whitespace) enclosed in single , double quotes or backticks

var s1 = "double quotes"; // "" -> most common way to write a string
var s2 = "single quotes"; // '' -> works exactly the same as ""
var s3 = `backticks`; // `` -> template literal, can also hold ${} and multiple lines

// note : value taken as an input using the prompt function is of type String by default

var txt = "hello world";
txt[0] = "w"; // strings are IMMUTABLE -> you cannot change a character in place, this line is silently ignored
console.log(txt); // "hello world" (unchanged) -> to "change" a string you must build a NEW string

// str.length : return the number of characters in the string

console.log(txt.length); // 11 -> spaces are characters too (h,e,l,l,o,space,w,o,r,l,d)

// concatenation:
// process of adding two or more strings together using the "+"

// var fName = prompt("Enter your first name :");          // prompt() returns a String
// var lName = prompt("Enter your last name :");           // String
// var city = prompt("Enter your city :");                 // String
// var age = Number(prompt("Enter your age : "));          // Number() converts "25" -> 25
// var height = parseFloat(prompt("Enter your height : ")); // parseFloat keeps decimals -> 5.9
// var weight = parseInt(prompt("Enter your weight : "));   // parseInt cuts decimals -> 70 from "70.8"

// typeof keyword returns the data type of the value / variable written after it

// console.log(
//   typeof fName,   // "string"
//   typeof lName,   // "string"
//   typeof city,    // "string"
//   typeof age,     // "number"  (because of Number())
//   typeof weight,  // "number"  (because of parseInt())
//   typeof height   // "number"  (because of parseFloat())
// );

// building a sentence the long way: every piece joined by "+", spaces added manually
// var mess =
//   "My name is " +
//   fName +
//   " " +
//   lName +
//   " and  i am " +
//   age +
//   " years old living in " +
//   city;

// string literal / template literal
// `` backticks are used to create a string, where variables/values/expressions are
// injected using ${}

// same sentence, one line, no "+" and no manual spaces -> easier to read
// var mess_temp = `My name is ${fName} ${lName} and i am ${age} years old living in ${city}`;

// console.log(mess);

// "+" has two jobs: ADD numbers, or JOIN strings. if ANY side is a string -> it joins
// console.log(12 + 12);      // 24   -> number + number = addition
// console.log("12" + 12);    // "1212" -> string present, so 12 is converted to "12" and joined
// console.log("12" + "12");  // "1212" -> string + string = join
// console.log(+"12" + 12);   // 24   -> unary + converts "12" into the number 12 first
// console.log(-"12" + 12);   // 0    -> unary - converts "12" into -12, then -12 + 12

// indexing
// counting starting form 0 used to access characters/items of a string / array
// [ ] are used to use indexing with string and array

var word = "hello";

// h e l l o
// 1 2 3 4 5 : normal counting (count length)
// 0 1 2 3 4 : positive indexing (L -> R)
//-5-4-3-2-1 : negative indexing (R -> L)

console.log(word[0]); // "h"
console.log(word[1]); // "e"
console.log(word[2]); // "l"
console.log(word[3]); // "l"
console.log(word[4]); // "o"

// first character is always on the 0th position (positive)
// last character is alwaus on the str.length - 1 position

console.log(word[0]); // "h" -> first character
console.log(word[word.length - 1]); // "o" -> 5 - 1 = index 4, the last character

// \n is the escape sequence for a new line
// var address = "m-18, john doe,\nabc, xyz";
var address = `m-18, john doe,
abc, xyz`; // backticks keep the line break exactly as typed -> no \n needed
console.log(address);

// a quote type can sit freely inside the OTHER quote type
console.log('hello world my name is "Rohan"'); // "" inside '' -> fine
// \t = tab , \" = an escaped double quote (allowed to live inside "")
console.log("hello world my name is \t'Rohan' \"sharma\" ");

// string methods
// a method is a built-in function attached to the string, called with a dot -> str.method()
// IMPORTANT: no string method changes the original string, each one RETURNS a new value

console.log(word[0]); // "h" -> bracket access
// return the character on the index specified (positive)
console.log(word.charAt(0)); // "h"
console.log(word.charAt(-1)); // "" -> charAt does NOT understand negative index

// return the character on the index specified (positive and negative)
console.log(word.at(0)); // "h"
console.log(word.at(-1)); // "o" -> at() counts from the right with negatives

console.log(word[101]); // undefined -> index does not exist
console.log(word.charAt(101)); // "" -> charAt gives an empty string instead of undefined
console.log(word.charCodeAt(0)); // the number code of h => 104
console.log(word.charCodeAt(4)); // the number code of h => 111

console.log(word.toUpperCase()); // "HELLO" -> new string, `word` is still "hello"
console.log(word.toLowerCase()); // "hello"

// real use of toLowerCase: comparing user input without caring about capitals
// var email = "hello@email.com";
// var input = prompt("").toLowerCase();  // "HELLO@Email.com" -> "hello@email.com"
// console.log(email === input);          // true

var txt = "hello world my name is john doe and i am an alien";
// index map used below:
// hello(0-4) world(6-10) my(12-13) name(15-18) is(20-21) john(23-26) doe(28-30) ...

// returns true if the substring is found in the string, if not found false
console.log(txt.includes("world")); // true
console.log(txt.includes("world", 12)); // false -> searching only from index 12 onward, "world" is before it

// returns index of the first occurance of the substring specified

console.log(txt.indexOf("is")); // 20 -> index where "is" starts
console.log(txt.indexOf("zoho")); // -1 if substring not found  (so -1 means "absent")
console.log(txt.indexOf("is", 25)); // -1 -> no "is" at/after index 25

// returns index of the last occurance of the substring specified (R -> L)
console.log(txt.lastIndexOf("o")); // 29 -> the "o" in "doe", the last one in the string
console.log(txt.lastIndexOf("o", 20)); // 7 -> searching backwards starting at index 20 -> the "o" of "world"
console.log(txt.lastIndexOf("o", 7)); // 7 -> the start position itself is allowed to match

// returns true if the string starts with the specified substring, else false
console.log(txt.startsWith("hell")); // true
console.log(txt.startsWith("my", 12)); // true -> treat index 12 as the new "start" of the string

// returns true if the string ends with the specified substring, else false
console.log(txt.endsWith("hell")); // false
console.log(txt.endsWith("ien")); // true -> "...alien"
console.log(txt.endsWith("doe", 31)); // true -> pretend the string is only its first 31 chars, which end in "doe"

var txtt = "pythonProgramming";
// p0 y1 t2 h3 o4 n5 P6 r7 o8 g9 r10 a11 m12 m13 i14 n15 g16   (length 17)

//  slice -> cut a piece out: slice(start, end) , start included / end excluded
console.log(txtt.slice(0, 6)); // "python"      -> 0(inclusive) - 5(as 6 is exclusive)
console.log(txtt.slice(6)); // "Programming" -> no end given = go till the end
console.log(txtt.slice(-6)); // "amming"      -> last 6 characters (negative = count from right)
console.log(txtt.slice(-6, -2)); // "ammi"        -> from index -6 up to (not including) -2

// substring(no negative indexing)
console.log(txtt.substring(0, 6)); // "python"      -> same as slice here
console.log(txtt.substring(6)); // "Programming" -> same as slice here
console.log(txtt.substring(-6)); // "pythonProgramming" -> negative is treated as 0
console.log(txtt.substring(-6, -2)); // ""            -> both become 0, so 0 to 0 = empty string

var r = "cat bat rat mat fat";

// replace the old with new (first occurance only)
console.log(r.replace("a", "x")); // "cxt bat rat mat fat" -> only the FIRST "a"
console.log(r.replace(/a/g, "x")); // "cxt bxt rxt mxt fxt" -> /a/g regex, g = global = every match
console.log(r.replaceAll("a", "x")); // "cxt bxt rxt mxt fxt" -> same result, easier to read
console.log(r.replaceAll("a", "x")); // original `r` is still untouched every time

var spacing = "           hello world         ";

console.log(spacing.trim()); // "hello world"        -> both leading and trailing
console.log(spacing.trimStart()); // "hello world         " -> leading
console.log(spacing.trimEnd()); // "           hello world" -> trailing
// trim() is what you run on every prompt()/form input before using it

console.log(word); // "hello" (5 characters)
// pad = stretch the string to a TOTAL length by adding filler
console.log(word.padEnd(10)); // "hello     " -> filler defaults to spaces
console.log(word.padEnd(10, "-=")); // "hello-=-=-" -> max length , fill string (filler repeats, then gets cut)
console.log(word.padStart(10)); // "     hello"
console.log(word.padStart(10, "-=")); // "-=-=-hello" -> max length , fill string

// methods return strings, so you can chain them left to right
console.log(word.padStart(10, "-").padEnd(15, "=")); // "-----hello====="

var cardNo = "234567843456";

// take input from user make first and 3 character of the string upper case and rest lower

// mcdonalds => McDonalds
// MCDONALDS => McDonalds

// repeat(n) = the string written n times; here 12 - 4 = 8 stars, then the real last 4 digits
var maskedCard = "*".repeat(cardNo.length - 4) + cardNo.slice(-4);
console.log(maskedCard); // "********3456" -> exactly how apps show a saved card

var data = "apple,banana,mango";

// split(separator) -> breaks a string into an ARRAY, cutting at every separator
console.log(data.split(",")); // ["apple", "banana", "mango"] -> this is how CSV text is read

console.log(txt.split()); // ["hello world my name is john doe and i am an alien"] -> no separator = whole string, 1 item
console.log(txt.split("")); // ["h","e","l","l","o"," ",...] -> "" = split into single characters
console.log(data.split(",", 2)); // ["apple", "banana"] -> second argument = limit how many pieces to keep
console.log(txt.split(" ")); // ["hello","world","my",...] -> splitting on space = list of words

// join(glue) does the opposite of split, reverse() flips the array order
console.log(txt.split(" ").reverse().join(" ")); // "alien an am i and doe john is name my world hello" -> words reversed
console.log(txt.split("").reverse().join(" ")); // every character reversed, glued back with spaces

var reversed = ""; // an empty string, the usual starting point for building a result piece by piece

// strings compare by character code, not by meaning
console.log("a" === "a"); // true
console.log("a" === "A"); // false -> comparison is case sensitive ("a"=97, "A"=65)
console.log("a" < "b"); // true  -> dictionary order works with < and >

// localeCompare: -1 = comes before , 0 = same , 1 = comes after (used for sorting names)
console.log("a".localeCompare("b")); // -1
console.log("b".localeCompare("a")); // 1

var mess = "my name is allen i am 2 year and i drink 5 bottles of milk";

// match(regex) -> find patterns instead of exact text
console.log(mess.match(/\d+/g)); // ["2", "5"] -> \d = a digit, + = one or more, g = find all
console.log(mess.match(/am/)); // ["am", index: 4, ...] -> one match object with where it was found
console.log(mess.match(/Geek/)); // null -> no match at all (note: null, not -1 and not [])

// number -> string, three ways
console.log(String(123)); // "123" -> clearest
console.log((123).toString()); // "123" -> method on the number
console.log(123 + ""); // "123" -> trick using "+" with an empty string

// string -> number, stops at the first character that is not part of a number
console.log(parseInt("199rem")); // 199  -> useful for reading CSS values
console.log(parseFloat("3.14abcdef")); // 3.14 -> keeps the decimal part

// ============================================================
// PRACTICE TASKS  (strings only - use what is covered above)
// use prompt() for input and console.log() for output
// ============================================================

// TASK 1 : Clean signup form
// Ask for an email. Users type messy input like "   Rohan@Gmail.COM  ".
// Clean it (remove extra spaces, make it all lowercase) and print the clean email.
// Then print its length.
// Hint: trim(), toLowerCase(), length

// TASK 2 : Email validator (basic)
// Using the clean email from Task 1, print:
//   - does it contain "@"           -> true/false
//   - does it end with ".com"       -> true/false
//   - the username part (before @)  -> e.g. "rohan"
//   - the domain part  (after @)    -> e.g. "gmail.com"
// Hint: includes(), endsWith(), indexOf("@"), slice()

// TASK 3 : Name card
// Ask for first name and last name.
// Print a line like : Rohan Sharma | RS | rohan.sharma@webigeeks.com
//   - full name with correct spacing
//   - initials in capitals (R and S)
//   - a company email built from lowercase first.last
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
