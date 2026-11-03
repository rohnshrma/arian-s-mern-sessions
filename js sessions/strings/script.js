// ============================================================
// STRINGS IN JAVASCRIPT - NOTES
// ============================================================

// ------------------------------------------------------------
// 1. WHAT IS A STRING
// ------------------------------------------------------------
// A string is text. Any group of characters wrapped in quotes.
// Three ways to write one:

var s1 = "double quotes";
var s2 = 'single quotes';
var s3 = `backticks`;

// Single and double are exactly the same. Pick one and stay consistent.
// Backticks are special: they let you put variables inside and
// write over multiple lines (see template literals below).

// Strings are PRIMITIVE, so copying one makes an independent copy.
// Strings are also IMMUTABLE: you can never change a string in place.
// Every method below gives back a NEW string. The old one stays as is.

var word = "hello";
word[0] = "J";
console.log(word); // "hello" - nothing happened

// So if you want the change, save the result:
word = word.toUpperCase();
console.log(word); // "HELLO"


// ------------------------------------------------------------
// 2. TEMPLATE LITERALS (backticks)
// ------------------------------------------------------------
// ${ } lets you drop any variable or expression into the text.

var name = "Rohan";
var age = 25;
console.log(`My name is ${name} and next year I'll be ${age + 1}`);
// My name is Rohan and next year I'll be 26

// Multi-line works too, only with backticks:
var poem = `line one
line two`;


// ------------------------------------------------------------
// 3. ESCAPE CHARACTERS
// ------------------------------------------------------------
// Used when you need a character that would otherwise break the string.
// \"  -> a double quote       \'  -> a single quote
// \\  -> a backslash          \n  -> new line
// \t  -> tab

console.log("She said \"hi\"");
console.log("line1\nline2");


// ------------------------------------------------------------
// 4. CONCATENATION (joining strings)
// ------------------------------------------------------------
console.log("Hello" + " " + "World"); // Hello World
console.log("5" + 5); // "55" - with a string, + joins instead of adding
console.log("5" - 2); // 3  - only + joins. Other math operators convert to number.


// ------------------------------------------------------------
// 5. PROPERTY: length
// ------------------------------------------------------------
// Counts the characters, spaces included. No brackets after it,
// because it's a property, not a method.

var str = "Hello World";
console.log(str.length); // 11


// ------------------------------------------------------------
// 6. ACCESSING CHARACTERS
// ------------------------------------------------------------
// Counting starts at 0, not 1.
//  H  e  l  l  o
//  0  1  2  3  4

var text = "Hello";
console.log(text[0]);          // "H"
console.log(text[text.length - 1]); // "o" (last character)
console.log(text.charAt(1));   // "e"
console.log(text.at(-1));      // "o" - negative counts from the end
console.log(text[99]);         // undefined (out of range with [])
console.log(text.charAt(99));  // "" (empty string with charAt)
console.log(text.charCodeAt(0)); // 72 - the number code of "H"


// ------------------------------------------------------------
// 7. CHANGING CASE
// ------------------------------------------------------------
var c = "Hello World";
console.log(c.toUpperCase()); // "HELLO WORLD"
console.log(c.toLowerCase()); // "hello world"
// Handy for comparing user input without caring about caps:
// if (input.toLowerCase() === "yes") ...


// ------------------------------------------------------------
// 8. SEARCHING INSIDE A STRING
// ------------------------------------------------------------
var sentence = "I love JavaScript. JavaScript is fun.";

// indexOf(x) -> position of the FIRST match, or -1 if not found
console.log(sentence.indexOf("JavaScript"));      // 7
console.log(sentence.indexOf("Python"));          // -1
console.log(sentence.indexOf("JavaScript", 8));   // 19 (start looking from index 8)

// lastIndexOf(x) -> position of the LAST match, or -1
console.log(sentence.lastIndexOf("JavaScript"));  // 19

// search(x) -> like indexOf but also accepts a regex
console.log(sentence.search("love"));             // 2

// includes(x) -> true / false, is it in there?
console.log(sentence.includes("fun"));            // true

// startsWith(x) / endsWith(x) -> true / false
console.log(sentence.startsWith("I love"));       // true
console.log(sentence.endsWith("fun."));           // true

// All of these are case sensitive: "i love" would not match "I love".


// ------------------------------------------------------------
// 9. EXTRACTING PARTS (slice, substring, substr)
// ------------------------------------------------------------
var t = "JavaScript";
//       0123456789

// slice(start, end) -> from start up to BUT NOT including end
console.log(t.slice(0, 4));   // "Java"
console.log(t.slice(4));      // "Script" (no end = go to the finish)
console.log(t.slice(-6));     // "Script" (negative = count from the back)
console.log(t.slice(-6, -3)); // "Scr"

// substring(start, end) -> same as slice, but
//   - does NOT understand negatives (treats them as 0)
//   - swaps the numbers if start > end
console.log(t.substring(0, 4)); // "Java"
console.log(t.substring(4, 0)); // "Java" (swapped)

// substr(start, count) -> start, then HOW MANY characters.
// Old and deprecated. Know it exists, but use slice instead.
console.log(t.substr(4, 3));    // "Scr"

// Easy rule: just use slice.


// ------------------------------------------------------------
// 10. REPLACING
// ------------------------------------------------------------
var r = "cat bat cat";

console.log(r.replace("cat", "dog"));    // "dog bat cat" (only the FIRST one)
console.log(r.replaceAll("cat", "dog")); // "dog bat dog" (every one)
console.log(r.replace(/cat/g, "dog"));   // "dog bat dog" (regex with g flag = global)
// The original r never changes. Save the result if you need it.


// ------------------------------------------------------------
// 11. TRIMMING WHITESPACE
// ------------------------------------------------------------
// Removes spaces / tabs / new lines. Very useful on form input.

var padded = "   hi there   ";
console.log(padded.trim());      // "hi there"
console.log(padded.trimStart()); // "hi there   "
console.log(padded.trimEnd());   // "   hi there"
// Only the edges. Spaces in the middle stay.


// ------------------------------------------------------------
// 12. PADDING
// ------------------------------------------------------------
// Makes the string a certain length by adding filler characters.
// padStart(totalLength, filler)  /  padEnd(totalLength, filler)

console.log("5".padStart(3, "0"));    // "005"
console.log("abc".padEnd(6, "*"));    // "abc***"
// Common use: times like 09:05, or hiding a card number:
console.log("1234".padStart(16, "*")); // "************1234"


// ------------------------------------------------------------
// 13. REPEAT
// ------------------------------------------------------------
console.log("ha".repeat(3)); // "hahaha"
console.log("-".repeat(20)); // a divider line


// ------------------------------------------------------------
// 14. SPLIT (string -> array)
// ------------------------------------------------------------
// Cuts the string wherever the separator is and hands you an array.

var csv = "apple,banana,mango";
console.log(csv.split(","));       // ["apple", "banana", "mango"]
console.log("a b c".split(" "));   // ["a", "b", "c"]
console.log("hello".split(""));    // ["h", "e", "l", "l", "o"] (every character)
console.log(csv.split(",", 2));    // ["apple", "banana"] (limit the pieces)

// The reverse is array.join() which turns an array back into a string.
// Classic trick: reverse a string
console.log("hello".split("").reverse().join("")); // "olleh"


// ------------------------------------------------------------
// 15. CONCAT
// ------------------------------------------------------------
// Another way to join. Most people just use + or a template literal.
console.log("Hello".concat(" ", "World")); // "Hello World"


// ------------------------------------------------------------
// 16. COMPARING STRINGS
// ------------------------------------------------------------
console.log("a" === "a");  // true
console.log("a" === "A");  // false (case matters)
console.log("a" < "b");    // true (compares by alphabet / character code)

// localeCompare -> proper alphabetical comparison, handy for sorting.
// returns negative (comes before), 0 (same), positive (comes after)
console.log("a".localeCompare("b")); // -1
console.log(["b", "c", "a"].sort((x, y) => x.localeCompare(y))); // ["a","b","c"]


// ------------------------------------------------------------
// 17. MATCH (with regex)
// ------------------------------------------------------------
// Pulls out the matches of a pattern.
var m = "I have 2 cats and 10 dogs";
console.log(m.match(/\d+/g)); // ["2", "10"] (all the numbers)
console.log(m.match(/cats/)); // gives details: the match, its index, etc.
console.log(m.match(/bird/)); // null (nothing found)
// matchAll(regex) returns every match with full details (regex needs g flag).


// ------------------------------------------------------------
// 18. CONVERTING TO / FROM STRING
// ------------------------------------------------------------
console.log(String(123));       // "123"
console.log((123).toString());  // "123"
console.log(123 + "");          // "123" (quick trick)
console.log(Number("42"));      // 42
console.log(Number("abc"));     // NaN (not a number)
console.log(parseInt("42px"));  // 42 (reads numbers until it hits a letter)
console.log(parseFloat("3.14abc")); // 3.14


// ------------------------------------------------------------
// 19. QUICK CHEAT SHEET
// ------------------------------------------------------------
// length            -> how many characters
// [i] / charAt(i) / at(i)   -> character at a position
// toUpperCase / toLowerCase -> change caps
// indexOf / lastIndexOf / search -> where is it? (-1 = not there)
// includes / startsWith / endsWith -> yes or no
// slice / substring -> cut out a part
// replace / replaceAll -> swap text
// trim / trimStart / trimEnd -> remove edge spaces
// padStart / padEnd -> fill up to a length
// repeat -> copy it n times
// split -> string into array
// concat / + / `${}` -> join
// match / matchAll -> regex finds
// localeCompare -> alphabetical compare
//
// REMEMBER: strings can't be edited in place. Methods return new strings.
