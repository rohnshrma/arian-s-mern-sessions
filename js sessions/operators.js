// # Operators
// an operator is a symbol that performs an action on values (called operands)
// 12 + 34  ->  12 and 34 are operands, + is the operator

//    arithmetic operators
// used for maths. they never change the variables, they RETURN a new value

var a = 12;
var b = 34;

console.log(a + b); // sum                 -> 46
console.log(a - b); // difference          -> -22  (negative is fine)
console.log(a * b); // product             -> 408
console.log(a / b); // divide(quotient)    -> 0.35294117647058826  (JS division always keeps decimals, never cuts them)
console.log(a % b); // divide(remainder)   -> 12  (12 does not fit in 34 even once, so the whole 12 is left over)
console.log(a ** b); // exponential(power)  -> 4.922235242952027e+36  (12 to the power 34; e+36 means "move the dot 36 places right")

// % (modulus) is the "what is left over" operator, used in real code for:
//   n % 2 === 0  -> is the number even
//   n % 10       -> the last digit
// precedence (order of solving): **  then  * / %  then  + -   ; use () to force your own order
console.log(2 + 3 * 4); // 14, not 20 -> * runs before +
console.log((2 + 3) * 4); // 20        -> () runs first

// assignment operators
// = puts a value INTO a variable. it is not "equals to", it is "becomes"

var x = 34; // regular assignment
console.log(x); // 34

// the long way to update a variable: take the old value, change it, put it back
// x = x + 10;

// compound assignment = shortcut for exactly the line above
x += 10; // add and assign          -> x = x + 10  -> 34 + 10
console.log(x); // 44
x -= 10; // sub and assign          -> x = x - 10  -> 44 - 10
console.log(x); // 34
x *= 10; // multiply and assign     -> x = x * 10  -> 34 * 10
console.log(x); // 340
x /= 10; // quotient and assign     -> x = x / 10  -> 340 / 10
console.log(x); // 34
x %= 10; // remainder and assign    -> x = x % 10  -> 34 % 10, remainder 4
console.log(x); // 4
x **= 10; // exponential and assign  -> x = x ** 10 -> 4 to the power 10
console.log(x); // 1048576
// note: each line uses the value left behind by the PREVIOUS line, so order matters

// comparison operators
// they always answer a yes/no question, so the result is always a boolean: true or false

// greater than
console.log(12 > 10); // true
// greater than or equals to
console.log(12 >= 10); // true   (>= is also true when both are equal)
// lower than
console.log(12 < 10); // false
// lower than or equals to
console.log(12 <= 10); // false

// equals to (compares values not data type)
console.log(12 == 12); // true
console.log(12 == "12"); // true  -> "loose" check: JS converts "12" into 12 first, then compares
// strict equals to (compares values and data type)
console.log(12 === 12); // true
console.log(12 === "12"); // false -> value matches but type does not (number vs string), so false

// == can surprise you, === never does -> ALWAYS use === and !== in real code.
// this matters most with prompt(), because prompt() always gives a STRING:
//   var age = prompt("age");   // user types 18  ->  "18"
//   age == 18   -> true
//   age === 18  -> false   (fix it with Number(age) === 18)

// not equals to (compares values not data type)
console.log(12 != 13); // true  -> they are genuinely different
console.log(12 != "12"); // false -> after conversion they ARE equal, so "not equal" is false

// strict not equals to (compares values and data type)
console.log(12 !== "13"); // true  -> different value AND different type
console.log(12 !== "12"); // true  -> same value but different type, so still "not strictly equal"

// ============================================================
// PRACTICE TASKS  (operators only - plus the string skills from string.js)
// use prompt() for input, Number()/parseInt()/parseFloat() to convert it,
// and console.log() for output.
// every answer below is either a number or a true/false value, and a comparison
// operator (>, >=, ===, !==) already GIVES you true/false - so you just log it
// directly. nothing here needs if/else, loops or functions.
// ============================================================

// TASK 1 : Restaurant bill
// Ask for the bill amount. Print:
//   - 5% GST on it
//   - 10% tip on it
//   - the final total (bill + GST + tip)
// Hint: Number(prompt(...)), then amount * 5 / 100

// TASK 2 : Split the bill
// Using the total from Task 1, ask how many friends are sharing.
// Print how much each person pays, and print it as a sentence using a template literal:
//   "Each of the 4 friends pays 393.75"

// TASK 3 : Discount price tag
// You have : var mrp = 2499; var discount = 30;   // 30% off
// Print the amount saved and the final selling price.
// Then print whether the final price is under 2000 -> true/false

// TASK 4 : Even or odd
// Ask for a number. Print whether it is even using % and ===.
// Also print whether it is odd (same idea, with !==).

// TASK 5 : Last digit / digit games
// Ask for a 4 digit PIN (as a number). Print:
//   - its last digit         (hint: n % 10)
//   - its first digit        (hint: parseInt(pin / 1000) or use the string way from string.js)
//   - whether the last digit is 0 -> true/false

// TASK 6 : Seconds to a readable duration
// You have : var seconds = 3725;
// Print it as hours, minutes and seconds -> 1 h 2 m 5 s
// Hint: hours = parseInt(seconds / 3600), remaining = seconds % 3600,
//       minutes = parseInt(remaining / 60), finalSeconds = remaining % 60
//       (just 4 arithmetic lines, no loop needed)

// TASK 7 : Temperature converter
// Ask for a temperature in Celsius. Print it in Fahrenheit.
// Formula: F = c * 9 / 5 + 32
// Then print whether it is "hot" (above 35 C) -> true/false

// TASK 8 : Shopping cart running total
// Start with : var cart = 0;
// Add three items one by one using += (e.g. 299, 1250, 80) and print the total after each add.
// Then apply a flat 100 off using -= and print the final payable amount.

// TASK 9 : Delivery charge rule
// You have : var orderValue = 450;
// Print whether free delivery applies (order must be >= 500) -> true/false
// Also print how much more the user must add to reach 500.

// TASK 10 : Pagination
// You have : var totalProducts = 47; var perPage = 10;
// Print:
//   - how many full pages there are       (hint: parseInt(total / perPage))
//   - how many products are on the last, partly filled page   (hint: %)
//   - whether the products divide evenly into pages -> true/false

// TASK 11 : Marksheet
// Ask for marks in 3 subjects (out of 100 each). Print:
//   - the total
//   - the percentage
//   - whether the student passed (percentage >= 33) -> true/false
//   - whether the student got a distinction (percentage >= 75) -> true/false

// TASK 12 : The prompt() trap  (== vs ===)
// Ask the user to enter the number 18.
// Print:
//   - typeof the input                 -> "string"
//   - input == 18                      -> true   (loose check converts it)
//   - input === 18                     -> false  (string is not number)
//   - Number(input) === 18             -> true   (the correct way)
// Write in a comment WHY the third line is false.

// TASK 13 : Login check
// Ask for a username and a password twice (password and confirm password).
// Print:
//   - do the two passwords match exactly -> use === on the trimmed strings
//   - is the password long enough (length >= 8) -> true/false
//   - is the username free of spaces      (hint: compare input with input.trim(), or use includes(" ") from string.js)

// TASK 14 : EMI / simple interest
// You have : var principal = 50000; var ratePerYear = 12; var years = 2;
// Print:
//   - the simple interest       (principal * rate * years / 100)
//   - the total repayable       (principal + interest)
//   - the monthly EMI           (total / (years * 12))
//   - whether the EMI is affordable on a 25000 salary (EMI must be under 40% of salary) -> true/false
