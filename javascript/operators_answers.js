console.log(`OPERATORS ANSWERS`);

// ============================================================
// PRACTICE TASKS  (operators only - plus the string skills from string.js)
// use prompt() for input, Number()/parseInt()/parseFloat() to convert it,
// and console.log() for output.
// every answer below is either a number or a true/false value, and a comparison
// operator (>, >=, ===, !==) already GIVES you true/false - so you just log it
// directly. nothing here needs if/else, loops or functions.
// ============================================================

// TASK 1 : Restaurant bill
// Ask for the bill amount.
const bill = 543.21; // Number(prompt(`Bill Amount`, 100.00))
// Print:
//   - 5% GST on it
const gst = 0.05 * bill;
//   - 10% tip on it
const tip = 0.1 * bill;
//   - the final total (bill + GST + tip)
const total = bill + gst + tip;
// Hint: Number(prompt(...)), then amount * 5 / 100
console.log(
    `Bill: ${bill}, GST: ${gst.toFixed(2)}, Tip: ${tip.toFixed(2)}, Total: ${total.toFixed(2)}.`,
);

// TASK 2 : Split the bill
// Using the total from Task 1, ask how many friends are sharing.
let divisor = 3; // Number(prompt(`Number to split by`, `3`))
// Print how much each person pays, and print it as a sentence using a template literal:
//   "Each of the 4 friends pays 393.75"
console.log(
    `Each of the ${divisor} friends pays ${(total / divisor).toFixed(2)}.`,
);

// TASK 3 : Discount price tag
// You have : var mrp = 2499; var discount = 30;   // 30% off
var mrp = 2499;
var discount = 30;
let finalPrice = mrp * ((100 - discount) / 100);
let amtSaved = mrp * (discount / 100);
let under2000 = finalPrice < 2000 ? `under 2000!` : `not under 2000.`;
// Print the amount saved and the final selling price.
// Then print whether the final price is under 2000 -> true/false
console.log(
    `Final price: ${finalPrice.toFixed(2)}—${under2000} Saved: ${amtSaved.toFixed(2)}.`,
);

// TASK 4 : Even or odd
// Ask for a number. Print whether it is even using % and ===.
let num = 47; // Number(prompt(`Number`, 47))
console.log(`Your number is ${num % 2 === 0 ? "even" : "odd"}.`);
// Also print whether it is odd (same idea, with !==).

// TASK 5 : Last digit / digit games
// Ask for a 4 digit PIN (as a number).
let pin = `1234`; // prompt(`PIN`, 0000)
// Print:
//   - its last digit         (hint: n % 10)
//   - its first digit        (hint: parseInt(pin / 1000) or use the string way from string.js)
//   - whether the last digit is 0 -> true/false
console.log(
    `Last digit: ${pin.at(-1)}. First digit: ${pin.at(0)}. Last digit ${pin.at(-1) == 0 ? `is` : `is not`} 0.`,
);

// TASK 6 : Seconds to a readable duration
// You have : var seconds = 3725;
var seconds = 3725;
// Print it as hours, minutes and seconds -> 1 h 2 m 5 s
// Hint: hours = parseInt(seconds / 3600), remaining = seconds % 3600,
//       minutes = parseInt(remaining / 60), finalSeconds = remaining % 60
//       (just 4 arithmetic lines, no loop needed)
console.log(
    `Time value: ${parseInt(seconds / 3600)}h ${parseInt((seconds % 3600) / 60)}m ${seconds % 60}s.`,
);

// TASK 7 : Temperature converter
// Ask for a temperature in Celsius. Print it in Fahrenheit.
let tempCelc = 24; // Number(prompt(`Temperature in Celsius`, 24));
// Formula: F = c * 9 / 5 + 32
// Then print whether it is "hot" (above 35 C) -> true/false
console.log(
    `Temperature in Fahrenheit: ${Math.round((tempCelc * 9) / 5 + 32)}. ${tempCelc > 35 ? `Hot!` : `Not hot.`}`,
);

// TASK 8 : Shopping cart running total
// Start with : var cart = 0;
var cart = 0;
// Add three items one by one using += (e.g. 299, 1250, 80) and print the total after each add.
cart += 299;
console.log(`Intermediate cart value: ${cart}.`);
cart += 1250;
console.log(`Intermediate cart value: ${cart}.`);
cart += 80;
console.log(`Intermediate cart value: ${cart}.`);
// Then apply a flat 100 off using -= and print the final payable amount.
cart -= 100;
console.log(`Final cart value: ${cart}.`);

// TASK 9 : Delivery charge rule
// You have : var orderValue = 450;
var orderValue = 450;
// Print whether free delivery applies (order must be >= 500) -> true/false
// Also print how much more the user must add to reach 500.
console.log(
    `Free delivery ${orderValue >= 500 ? `applies` : `does not apply. You must add ${500 - orderValue}`}.`,
);

// TASK 10 : Pagination
// You have : var totalProducts = 47; var perPage = 10;
var totalProducts = 47;
var perPage = 10;
// Print:
//   - how many full pages there are       (hint: parseInt(total / perPage))
//   - how many products are on the last, partly filled page   (hint: %)
//   - whether the products divide evenly into pages -> true/false
const fullPages = parseInt(totalProducts / perPage);
const onPartialPage = totalProducts % perPage;
const isEvenPages = onPartialPage === 0 ? `do` : `do not`;
const onFinalPage = onPartialPage === 0 ? perPage : onPartialPage;
console.log(
    `There are ${fullPages} full pages, with ${onFinalPage} on the final page. (Products ${isEvenPages} divide evenly into pages.)`,
);

// TASK 11 : Marksheet
// Ask for marks in 3 subjects (out of 100 each). Print:
//   - the total
//   - the percentage
//   - whether the student passed (percentage >= 33) -> true/false
//   - whether the student got a distinction (percentage >= 75) -> true/false

// TASK 12 : The prompt() trap  (== vs ===)
// Ask the user to enter the number 18.
let numInput = `18`; //prompt(`Enter 18`)
// Print:
//   - typeof the input                 -> "string"
console.log(typeof numInput);
//   - input == 18                      -> true   (loose check converts it)
console.log(numInput == 18);
//   - input === 18                     -> false  (string is not number)
console.log(numInput === 18);
//   - Number(input) === 18             -> true   (the correct way)
console.log(Number(numInput) === 18);
// Write in a comment WHY the third line is false.
// Because the types do not match.

// TASK 13 : Login check
// Ask for a username and a password twice (password and confirm password).
let user = `Roger`; // prompt(`Username`)
let pswd = `passwerd`; // prompt(`Password`)
let confirmPswd = `passwerd`; // prompt(`Confirm Password`)
// Print:
//   - do the two passwords match exactly -> use === on the trimmed strings
console.log(
    `The passwords ${pswd === confirmPswd ? `match` : `do not match`}.`,
);
//   - is the password long enough (length >= 8) -> true/false
console.log(`The password ${pswd.length >= 8 ? `is` : `is not`} long enough.`);
//   - is the username free of spaces      (hint: compare input with input.trim(), or use includes(" ") from string.js)
console.log(
    `The username ${user.includes(` `) ? `is not` : `is`} free of spaces.`,
);

// TASK 14 : EMI / simple interest
// You have : var principal = 50000; var ratePerYear = 12; var years = 2;
var principal = 50000;
var ratePerYear = 12;
var years = 2;
// Print:
//   - the simple interest       (principal * rate * years / 100)
var interest = (principal * ratePerYear * years) / 100;
console.log(`Simple interest: ${interest}.`);
//   - the total repayable       (principal + interest)
var totalRepayable = principal + interest;
console.log(`Total repayable: ${totalRepayable}.`);
//   - the monthly EMI           (total / (years * 12))
var monthlyEMI = total / (years * 12);
console.log(`Monthly EMI: ${monthlyEMI}.`);
//   - whether the EMI is affordable on a 25000 salary (EMI must be under 40% of salary) -> true/false
var salary = 25000;
var isAffordable =
    monthlyEMI <= 0.4 * salary ? `is affordable` : `is not affordable`;
console.log(`The EMI ${isAffordable} on a ${salary} salary.`);
