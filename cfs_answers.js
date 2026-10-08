console.log(`CFS ANSWERS`);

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

const gradeRules = [
    { grade: `A`, min: 90, max: 100 },
    { grade: `B`, min: 80, max: 90 },
    { grade: `C`, min: 70, max: 80 },
    { grade: `D`, min: 60, max: 70 },
    { grade: `F`, min: 0, max: 60 },
];

let markInput = 95; //prompt(`Mark (between 0–100)`)

let letterGrade = gradeRules.find(
    (bracket) => bracket.min <= markInput && markInput <= bracket.max,
).grade;

console.log(`Your grade: ${letterGrade}.`);

// TASK 2 : BMI category
// You have : var weight = 68; var heightInMeters = 1.72;
// bmi = weight / (heightInMeters ** 2)
var weight = 68;
var heightInMeters = 1.72;
var bmi = weight / heightInMeters ** 2;
// Build a `bmiCategories` array of { max, label } objects (Underweight < 18.5,
// Normal < 25, Overweight < 30, Obese otherwise -> use Infinity) and .find()
// the first one where bmi <= max.
const bmiCategories = [
    { max: 18.5, label: `Underweight` },
    { max: 25, label: `Normal` },
    { max: 30, label: `Overweight` },
    { max: Infinity, label: `Obese` },
];

bmiValue = bmiCategories.find((category) => bmi <= category.max).label;
console.log(bmiValue);

// TASK 3 : Movie ticket pricing
// Build a `ticketCategory` lookup OBJECT (not array) : { kid: 100, adult: 200, senior: 120 }
// Ask for the category string and look the price up with ticketCategory[category].
// Use ?? to fall back to "Invalid category" if the key doesn't exist.
// Then use a ternary to add a weekend surcharge of 50 if var isWeekend = true;

const ticketCategories = {
    kid: 100,
    adult: 200,
    senior: 120,
};

let ticketInput = `kid`; // prompt(`Ticket Category`)
let ticketPrice = ticketCategories[ticketInput] ?? `Invalid category.`;
var isWeekend = true;
var surcharge = 50;
console.log(
    typeof ticketPrice === `number` && isWeekend
        ? ticketPrice + surcharge
        : ticketPrice,
);

// TASK 4 : Season finder
// Ask for a month number (1-12). Build a `seasons` array of
// { months: [...], label } objects (e.g. { months: [12,1,2], label: "Winter" }).
// Use .find() with array.includes() to find the matching season
// (hint: seasons.find(s => s.months.includes(month))).
const seasons = [
    { months: [12, 1, 2], label: "Winter" },
    { months: [3, 4, 5], label: "Spring" },
    { months: [6, 7, 8], label: "Summer" },
    { months: [10, 11, 12], label: "Autumn" },
];
let monthInput = 10; // Number(prompt(`Month Number`));

let seasonReturn = seasons.find((seasonObj) =>
    seasonObj.months.includes(monthInput),
).label;

console.log(`The season of month ${monthInput} is ${seasonReturn}.`);

// TASK 5 : Shipping cost rules
// You have : var weightInKg = 7.5; var isExpress = true;
var weightInKg = 7.5;
var isExpress = true;
// Build a `shippingRates` array of { max, cost } tiers (<=1: 40, <=5: 80,
// <=10: 150, else Infinity: 250) and .find() the right tier.
// Then use a ternary: isExpress doubles the found cost.

const shippingRates = [
    { max: 1, cost: 40 },
    { max: 5, cost: 80 },
    { max: 10, cost: 150 },
    { max: Infinity, cost: 250 },
];

let baseRate = shippingRates.find((rateObj) => weightInKg <= rateObj.max).cost;
console.log(isExpress ? baseRate * 2 : baseRate);

// TASK 6 : Currency converter with rate tiers
// You have : var amountInUSD = 2500;
var amountInUSD = 2500;
// Build a `rateTiers` array of { min, rate } objects (>2000: 83.0,
// >500: 83.5, else: 84.0) sorted highest min first, and .find() the first
// tier where amountInUSD > tier.min (else branch -> use min: 0).
// Print the converted amount AND which tier was used.
const rateTiers = [
    { min: 2000, rate: 83.0 },
    { min: 500, rate: 83.5 },
    { min: 0, rate: 84.0 },
];
let rate = rateTiers.find((tier) => tier.min <= amountInUSD).rate / 100;
console.log(
    `The converted amount is ${rate * amountInUSD}, using the rate ${rate}.`,
);

// TASK 7 : E-commerce coupon codes
// Build a `coupons` OBJECT : { SAVE10: 0.10, SAVE20: 0.20, FLAT50: "flat50" }
// Ask for a coupon code, look it up with coupons[code] ?? 0.
// You have : var cartTotal = 1800;
// Use a ternary to handle the "flat50" case differently from a percentage.
// Then another ternary: "Free shipping" if the final total > 1000, else not.
var cartTotal = 1800;
const coupons = { SAVE10: 0.1, SAVE20: 0.2, FLAT50: "flat50" };
let couponInput = `SAVE10`; //prompt(`Coupon Code`)
let lookupRate = coupons[couponInput] ?? 0;
let newCartTotal =
    lookupRate === `flat50` ? cartTotal - 50 : cartTotal * (1 - lookupRate);
let isFreeShipping = newCartTotal > 1000 ? `qualifies` : `does not qualify`;

console.log(
    `Your final total is: ${newCartTotal}. Your order ${isFreeShipping} for free shipping.`,
);

// TASK 8 : Interest rate by account type
// Build an `accountRates` OBJECT : { savings: 3, current: 0, fixed: 6.5 }
// Ask for account type, look up the base rate with ?? 0 for invalid types.
// You have : var yearsAsCustomer = 6;
// Use a ternary to add a 0.5 loyalty bonus if yearsAsCustomer > 5.
const accountRates = {
    savings: 3,
    current: 0,
    fixed: 6.5,
};
let accTypeInput = `savings`; //prompt(`Account Type`);
let accRate = accountRates[accTypeInput] ?? 0;
var yearsAsCustomer = 6;
let rateWithBonus = yearsAsCustomer > 5 ? accRate + 0.5 : accRate;

// TASK 9 : Restaurant table allocation
// You have : var partySize = 6;
// Build a `tableRules` array of { max, table } objects (<=2: "Table for 2",
// <=4: "Table for 4", <=8: "Table for 8", else Infinity: "Banquet hall")
// and .find() the right one. Then a ternary for "Reserve in advance" (>8).

var partySize = 6;
const tableRules = [
    { max: 2, table: `Table for 2` },
    { max: 4, table: `Table for 4` },
    { max: 8, table: `Table for 8` },
    { max: Infinity, table: `Banquet Hall` },
];

let rightTable = tableRules.find((rule) => partySize <= rule.max).table;
console.log(
    `You need: ${rightTable}.${partySize > 8 ? `Please reserve in advance` : ``}`,
);

// TASK 10 : HTTP-style status lookup
// You have : var statusCode = 404;
// Build a `statusMessages` OBJECT mapping codes to text:
// { 200: "OK", 201: "Created", 400: "Bad Request", 404: "Not Found", 500: "Server Error" }
// Look it up with statusMessages[statusCode] ?? "Unknown status code".

var statusCode = 404;
const statusMessages = {
    200: "OK",
    201: "Created",
    400: "Bad Request",
    404: "Not Found",
    500: "Server Error",
};

console.log(`The status code is: ${statusMessages[statusCode]}.`);

// TASK 11 : Role-based permission lookup
// You have : var role = "editor";
// Build a `permissions` OBJECT : { admin: "full access", editor: "can edit and view",
// viewer: "view only" }. Look up permissions[role] ?? "No access".
// Then use optional chaining on a `currentUser` object (var currentUser = { profile: { role: "editor" } };)
// to safely read currentUser.profile?.role and compare it to `role`.
var role = "editor";
const permissions = {
    admin: "full access",
    editor: "can edit and view",
    viewer: "view only",
};
let lookupRole = permissions[role] ?? `no access`;

var currentUser = { profile: { role: "editor" } };

var currentRole = currentUser.profile?.role;

console.log(`Current user has selected role: ${role === currentRole}.`);

// TASK 12 : Delivery slot pricing
// You have : var distanceInKm = 12;
// Build a `deliverySlots` array of { max, fee } tiers (<=5: 20, <=15: 40,
// <=30: 70, else Infinity: 120) and .find() the fee.
// Use ?? to default to 0 if somehow nothing is found.
var distanceInKm = 12;
const deliverySlots = [
    { max: 5, fee: 20 },
    { max: 15, fee: 40 },
    { max: 30, fee: 70 },
    { max: Infinity, fee: 120 },
];

console.log(
    `The delivery fee is: ${deliverySlots.find((slot) => distanceInKm <= slot.max).fee ?? 0}.`,
);

// TASK 13 : Subscription plan features
// Build a `plans` OBJECT where each value is itself an object:
// { basic: { price: 199, storage: "5GB" }, pro: { price: 499, storage: "50GB" },
//   enterprise: { price: 1499, storage: "500GB" } }
// Ask for a plan name, look it up, then use optional chaining (plans[name]?.price)
// so an invalid plan name doesn't throw - print "Invalid plan" via ?? instead.

const plans = {
    basic: { price: 199, storage: "5GB" },
    pro: { price: 499, storage: "50GB" },
    enterprise: { price: 1499, storage: "500GB" },
};

let planName = `pro`; // prompt(`Plan`)
console.log(
    `The plan's price is: ${plans[planName]?.price ?? `invalid plan`}.`,
);

// TASK 14 : Age-based ticket + seat class combo (two lookups)
// You have : var age = 45; var seatClass = "business";
// Build `ageDiscount` as an array of { max, percent } tiers and `classMultiplier`
// as an object : { economy: 1, business: 1.8, first: 2.5 }.
// Combine both: baseFare * classMultiplier[seatClass] * (1 - ageDiscount found.percent / 100)
var age = 45;
var seatClass = "business";
var baseFare = 1000;
const ageDiscounts = [
    { max: 10, percent: 20 },
    { max: 60, percent: 0 },
    { max: Infinity, percent: 20 },
];
const classMultiplier = { economy: 1, business: 1.8, first: 2.5 };
console.log(
    `Your ticket costs ${baseFare * classMultiplier[seatClass] * (1 - ageDiscounts.find((discountCategory) => age <= discountCategory.max).percent / 100)}.`,
);

// TASK 15 : Pin code to city lookup
// Build a `pinCodeMap` OBJECT : { "400001": "Mumbai", "110001": "Delhi", "560001": "Bangalore" }
// Ask for a pin code, look it up with pinCodeMap[pin] ?? "City not found".

const pinCodeMap = { 400001: "Mumbai", 110001: "Delhi", 560001: "Bangalore" };
let pinCode = 400001; // Number(prompt(`Pin code`))
console.log(`City: ${pinCodeMap[pinCode] ?? `City not found`}.`);

// TASK 16 : Loan EMI eligibility (plain if/else is fine here - genuine yes/no gate)
// You have : var salary = 45000; var existingEmi = 12000; var newEmi = 9000;
var salary = 45000;
var existingEmi = 12000;
var newEmi = 9000;
// Eligible only if (existingEmi + newEmi) is under 40% of salary.
// This is a single real condition, not a rule table - plain if/else, print
// "Loan Approved" or "Loan Rejected".
console.log(
    `${existingEmi + newEmi < 0.4 * salary ? `Loan Approved` : `Loan Rejected`}.`,
);
// TASK 17 : Password strength via rule table
// Ask for a password string. Build a `strengthRules` array of
// { test: (pwd) => pwd.length >= cond, label } - OR simpler: build it as
// { minLength, label } tiers [ {minLength:10,label:"Strong"}, {minLength:6,label:"Medium"},
// {minLength:0,label:"Weak"} ] sorted highest first, .find() where password.length >= minLength.
let pswdToTest = `passwerd`; // prompt(`Password to test`)
const strengthRules = [
    { minLength: 10, label: "Strong" },
    { minLength: 6, label: "Medium" },
    { minLength: 0, label: "Weak" },
];
console.log(
    `Password strength: ${strengthRules.find((category) => category.minLength <= pswdToTest.length).label}.`,
);

// TASK 18 : Discount engine by cart value (reusable rule table)
// You have : var cartValue = 3200;
// Build a `discountTiers` array of { min, percent } (>=5000: 15, >=2000: 10,
// >=1000: 5, else: 0) sorted highest min first, .find() the matching tier,
// then compute and print the discounted total using a template literal.
var cartValue = 3200;
const discountTiers = [
    { min: 5000, percent: 15 },
    { min: 2000, percent: 10 },
    { min: 1000, percent: 5 },
    { min: 0, percent: 0 },
];

console.log(
    `Discounted total: ${((100 - discountTiers.find((tier) => tier.min <= cartValue).percent) / 100) * cartValue}.`,
);

// TASK 19 : Weekday work-hours lookup (object as a mini database)
// Build a `workHours` OBJECT : { mon: "9-6", tue: "9-6", wed: "9-6",
// thu: "9-6", fri: "9-6", sat: "10-2", sun: "Closed" }
// Ask for a 3-letter day code (lowercase) and look up workHours[day] ?? "Invalid day".

const workHours = {
    mon: "9-6",
    tue: "9-6",
    wed: "9-6",
    thu: "9-6",
    fri: "9-6",
    sat: "10-2",
    sun: "Closed",
};

let code = `mon`; // prompt(`3-letter day code)

console.log(`${workHours[code] ?? `Invalid day`}`);

// TASK 20 : Flight upgrade eligibility (plain if/else is fine here - genuine gate)
// You have : var milesFlown = 48000; var isPremiumMember = true; var seatsAvailable = 2;
// This depends on short-circuiting multiple unrelated booleans, not a value
// lookup - plain if/else is the right tool: seatsAvailable === 0 -> "No seats
// available"; else isPremiumMember && milesFlown > 40000 -> "Upgraded to
// Business"; else milesFlown > 40000 -> "Eligible, not premium"; else -> "Not eligible".

var milesFlown = 48000;
var isPremiumMember = true;
var seatsAvailable = 2;

if (seatsAvailable === 0) console.log(`No seats available`);
else if (isPremiumMember && milesFlown > 40000)
    console.log(`Upgraded to Business`);
else if (milesFlown > 40000) console.log(`Eligible, not premium`);
else console.log(`Not eligible`);
