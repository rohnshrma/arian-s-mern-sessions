// if :
// the code inside of an if block runs only when the given condition is true

// var age = parseInt(prompt("Enter your age : "));
// if (age >= 18) console.log("Adult");

// else if : fallback condition check

// var today = parseInt(prompt("Enter the day today (0-6) : "));
// if (today === 0) console.log("Sunday");
// else if (today === 1) console.log("Monday");
// else if (today === 2) console.log("Tuesday");
// else if (today === 3) console.log("Wednesday");
// else if (today === 4) console.log("Thursday");
// else if (today === 5) console.log("Friday");
// else if (today === 6) console.log("Saturday");

// else :  the code inside of the else block runs only when all the conditions
// above are false

// var today = parseInt(prompt("Enter the day today (0-6) : "));
// if (today === 0) console.log("Sunday");
// else if (today === 1) console.log("Monday");
// else if (today === 2) console.log("Tuesday");
// else if (today === 3) console.log("Wednesday");
// else if (today === 4) console.log("Thursday");
// else if (today === 5) console.log("Friday");
// else if (today === 6) console.log("Saturday");
// else console.log("Invalid Input");

// 90-100 : A
// 80-90 : B
// 70-80 : C
// 60-70 : D
//  0 <= 60 : Fail

// var marks = 12;

// if (marks > 90 && marks <= 100) console.log("A");
// else if (marks > 80 && marks <= 90) console.log("B");
// else if (marks > 70 && marks <= 80) console.log("C");
// else if (marks > 60 && marks <= 70) console.log("D");
// else if (marks > 0 && marks <= 60) console.log("F");
// else console.log("Invalid marks");

// var age = 34;
// var voterId = true;

// if (age >= 18) {
//   if (voterId) console.log("Eligible to vote");
//   else console.log("Not Eligible to vote");
// } else {
//   console.log("Minor");
// }

// switch

// var today = 0;

// switch (today) {
//   case 0:
//     console.log("Sunday");
//     break;
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   default:
//     console.log("Invalid Value");
//     break;
// }

// ticketing
// 1-4: free
// 5-10: $5
// 11-14: $15
// 15 > : $20

// var age = 12;

// switch (age) {
//   case 1:
//   case 2:
//   case 3:
//   case 4:
//     console.log("Free");
//     break;
//   case 5:
//   case 6:
//   case 7:
//   case 8:
//   case 9:
//   case 10:
//     console.log("Free");
//     break;
// }

const age = -33;

const ticketPrices = [
  { min: 1, max: 4, price: "Free" },
  { min: 5, max: 10, price: "$5" },
  { min: 11, max: 14, price: "$15" },
  { min: 15, max: Infinity, price: "$20" },
];

const ticket = ticketPrices.find(
  (backet) => age >= backet.min && age <= backet.max
);

// console.log(ticket ? `Ticketing bracket : ${ticket.price}` : "Invalid age");
console.log(ticket ? `Ticketing bracket : ${ticket.price}` : "Invalid age");

// ============================================================
// PRACTICE TASKS  (real-life, intermediate - no loops, no functions you write)
//
// These mirror the "ticketPrices" pattern above: in real codebases, a long
// if/else-if or switch chain that just maps a value to another value is
// usually replaced with a DATA structure (array of objects, or a plain
// object used as a lookup map) + .find()/.filter() + the ternary / ?? / ?.
// operators. That's concise, and it's reusable/dynamic because adding a new
// rule means adding one object to the array - not writing a new branch.
//
// Use this pattern for every task below. Only reach for if/else or switch
// when the task is a genuine one-off yes/no check (not a multi-tier rule
// table) - those are marked "(plain if/else is fine here)".
// use prompt() for input, Number()/parseInt()/parseFloat() to convert it.
// ============================================================

// TASK 1 : Grade calculator
// Ask for marks (0-100). Build a `gradeRules` array of
// { min, max, grade } objects (A/B/C/D/F) and use .find() to pick the
// matching one, like ticketPrices above. Print the grade with a template
// literal, falling back to "Invalid marks" with ?? / ternary if nothing matched.

// TASK 2 : BMI category
// You have : var weight = 68; var heightInMeters = 1.72;
// bmi = weight / (heightInMeters ** 2)
// Build a `bmiCategories` array of { max, label } objects (Underweight < 18.5,
// Normal < 25, Overweight < 30, Obese otherwise -> use Infinity) and .find()
// the first one where bmi <= max.

// TASK 3 : Movie ticket pricing
// Build a `ticketCategory` lookup OBJECT (not array) : { kid: 100, adult: 200, senior: 120 }
// Ask for the category string and look the price up with ticketCategory[category].
// Use ?? to fall back to "Invalid category" if the key doesn't exist.
// Then use a ternary to add a weekend surcharge of 50 if var isWeekend = true;

// TASK 4 : Season finder
// Ask for a month number (1-12). Build a `seasons` array of
// { months: [...], label } objects (e.g. { months: [12,1,2], label: "Winter" }).
// Use .find() with array.includes() to find the matching season
// (hint: seasons.find(s => s.months.includes(month))).

// TASK 5 : Shipping cost rules
// You have : var weightInKg = 7.5; var isExpress = true;
// Build a `shippingRates` array of { max, cost } tiers (<=1: 40, <=5: 80,
// <=10: 150, else Infinity: 250) and .find() the right tier.
// Then use a ternary: isExpress doubles the found cost.

// TASK 6 : Currency converter with rate tiers
// You have : var amountInUSD = 2500;
// Build a `rateTiers` array of { min, rate } objects (>2000: 83.0,
// >500: 83.5, else: 84.0) sorted highest min first, and .find() the first
// tier where amountInUSD > tier.min (else branch -> use min: 0).
// Print the converted amount AND which tier was used.

// TASK 7 : E-commerce coupon codes
// Build a `coupons` OBJECT : { SAVE10: 0.10, SAVE20: 0.20, FLAT50: "flat50" }
// Ask for a coupon code, look it up with coupons[code] ?? 0.
// You have : var cartTotal = 1800;
// Use a ternary to handle the "flat50" case differently from a percentage.
// Then another ternary: "Free shipping" if the final total > 1000, else not.

// TASK 8 : Interest rate by account type
// Build an `accountRates` OBJECT : { savings: 3, current: 0, fixed: 6.5 }
// Ask for account type, look up the base rate with ?? 0 for invalid types.
// You have : var yearsAsCustomer = 6;
// Use a ternary to add a 0.5 loyalty bonus if yearsAsCustomer > 5.

// TASK 9 : Restaurant table allocation
// You have : var partySize = 6;
// Build a `tableRules` array of { max, table } objects (<=2: "Table for 2",
// <=4: "Table for 4", <=8: "Table for 8", else Infinity: "Banquet hall")
// and .find() the right one. Then a ternary for "Reserve in advance" (>8).

// TASK 10 : HTTP-style status lookup
// You have : var statusCode = 404;
// Build a `statusMessages` OBJECT mapping codes to text:
// { 200: "OK", 201: "Created", 400: "Bad Request", 404: "Not Found", 500: "Server Error" }
// Look it up with statusMessages[statusCode] ?? "Unknown status code".

// TASK 11 : Role-based permission lookup
// You have : var role = "editor";
// Build a `permissions` OBJECT : { admin: "full access", editor: "can edit and view",
// viewer: "view only" }. Look up permissions[role] ?? "No access".
// Then use optional chaining on a `currentUser` object (var currentUser = { profile: { role: "editor" } };)
// to safely read currentUser.profile?.role and compare it to `role`.

// TASK 12 : Delivery slot pricing
// You have : var distanceInKm = 12;
// Build a `deliverySlots` array of { max, fee } tiers (<=5: 20, <=15: 40,
// <=30: 70, else Infinity: 120) and .find() the fee.
// Use ?? to default to 0 if somehow nothing is found.

// TASK 13 : Subscription plan features
// Build a `plans` OBJECT where each value is itself an object:
// { basic: { price: 199, storage: "5GB" }, pro: { price: 499, storage: "50GB" },
//   enterprise: { price: 1499, storage: "500GB" } }
// Ask for a plan name, look it up, then use optional chaining (plans[name]?.price)
// so an invalid plan name doesn't throw - print "Invalid plan" via ?? instead.

// TASK 14 : Age-based ticket + seat class combo (two lookups)
// You have : var age = 45; var seatClass = "business";
// Build `ageDiscount` as an array of { max, percent } tiers and `classMultiplier`
// as an object : { economy: 1, business: 1.8, first: 2.5 }.
// Combine both: baseFare * classMultiplier[seatClass] * (1 - ageDiscount found.percent / 100)

// TASK 15 : Pin code to city lookup
// Build a `pinCodeMap` OBJECT : { "400001": "Mumbai", "110001": "Delhi", "560001": "Bangalore" }
// Ask for a pin code, look it up with pinCodeMap[pin] ?? "City not found".

// TASK 16 : Loan EMI eligibility (plain if/else is fine here - genuine yes/no gate)
// You have : var salary = 45000; var existingEmi = 12000; var newEmi = 9000;
// Eligible only if (existingEmi + newEmi) is under 40% of salary.
// This is a single real condition, not a rule table - plain if/else, print
// "Loan Approved" or "Loan Rejected".

// TASK 17 : Password strength via rule table
// Ask for a password string. Build a `strengthRules` array of
// { test: (pwd) => pwd.length >= cond, label } - OR simpler: build it as
// { minLength, label } tiers [ {minLength:10,label:"Strong"}, {minLength:6,label:"Medium"},
// {minLength:0,label:"Weak"} ] sorted highest first, .find() where password.length >= minLength.

// TASK 18 : Discount engine by cart value (reusable rule table)
// You have : var cartValue = 3200;
// Build a `discountTiers` array of { min, percent } (>=5000: 15, >=2000: 10,
// >=1000: 5, else: 0) sorted highest min first, .find() the matching tier,
// then compute and print the discounted total using a template literal.

// TASK 19 : Weekday work-hours lookup (object as a mini database)
// Build a `workHours` OBJECT : { mon: "9-6", tue: "9-6", wed: "9-6",
// thu: "9-6", fri: "9-6", sat: "10-2", sun: "Closed" }
// Ask for a 3-letter day code (lowercase) and look up workHours[day] ?? "Invalid day".

// TASK 20 : Flight upgrade eligibility (plain if/else is fine here - genuine gate)
// You have : var milesFlown = 48000; var isPremiumMember = true; var seatsAvailable = 2;
// This depends on short-circuiting multiple unrelated booleans, not a value
// lookup - plain if/else is the right tool: seatsAvailable === 0 -> "No seats
// available"; else isPremiumMember && milesFlown > 40000 -> "Upgraded to
// Business"; else milesFlown > 40000 -> "Eligible, not premium"; else -> "Not eligible".
