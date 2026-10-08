// fixed iteration : for loop

// initialization
// condition
// update

// for (var i = 0; i < 1000; i += 100) {
//   console.log(i);
// }

// for (var i = 1000; i > 0; i -= 100) {
//   console.log(i);
// }

// var txt = "hello";
// console.log(txt[0]);
// console.log(txt[1]);
// console.log(txt[2]);
// console.log(txt[3]);
// console.log(txt[4]);

// for (var i = 0; i < txt.length; i += 1) {
//   console.log(txt[i], i);
// }

// let num = 12345678864574;
// let reverse = 0;
// let length = String(num).length;

// for (let i = 0; i < length; i += 1) {
//   let digit = num % 10;
//   reverse = reverse * 10 + digit;
//   num = Math.floor(num / 10);
//   console.log(digit, num);
// }

// console.log(reverse);

// let num = 11211;
// let original_no = num;
// let reverse = 0;

// let length = String(num).length;

// let i = 0;

// while (i < length) {
//   let digit = num % 10;
//   reverse = reverse * 10 + digit;
//   num = Math.floor(num / 10);
//   i += 1;
// }
// console.log(reverse);
// console.log(reverse === original_no);

// var email = prompt("Enter your email : ");
// while (email.length < 8 || !email.endsWith(".com") || !email.includes("@")) {
//   alert("Invalid email");
//   email = prompt("Enter your email : ");
// }
// alert("Valid email");

// var email = prompt("Enter your email : ");

// let validations = [
//   {
//     check: email.length >= 8,
//     message: "Email must have at least 8 characters",
//   },
//   {
//     check: email.includes("@"),
//     message: "Email must contain @",
//   },
//   {
//     check: email.endsWith(".com"),
//     message: "Email must end with .com",
//   },
// ];

// let isValid = true;

// for (let i = 0; i < validations.length; i++) {
//   if (!validations[i].check) {
//     alert(validations[i].message);
//     isValid = false;
//     break;
//   }
// }

// if (isValid) {
//   alert("Valid email");
// }

// let validations = [
//   (value) => value.length >= 8,
//   (value) => value.includes("@"),
//   (value) => value.endsWith(".com"),
// ];

// while (true) {
//   let isValid = true;
//   for (let i = 0; i < validations.length; i++) {
//     if (!validations[i](email)) {
//       isValid = false;
//       break;
//     }
//   }

//   if (isValid) {
//     break;
//   }

//   email = prompt("Enter your email : ");
// }

// alert("Valid Email");

var secret = Math.floor(Math.random() * 100) + 1;
console.log(secret);

//
