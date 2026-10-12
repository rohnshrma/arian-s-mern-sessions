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

// var secret = Math.floor(Math.random() * 100) + 1;
// console.log(secret);

// **20. Menu app**
// Make a small app that shows a menu, takes a number, checks it is valid, runs that option, and comes back to the menu until the user picks Exit. Build the menu from a list of options, where each option has a label and a function. To add a new option, you should only add one more item to the list.

// the money in the account, starts at 10000
// we use "let" because this number will keep changing
let balance = 10000;

// THE MENU AS DATA
// every option of the menu is one object inside this array
// label -> the text the user sees in the menu
// run   -> the function that does the work when the user picks this option
// want a new option tomorrow? just add one more object here, the loop below stays the same
let actions = [
    // option 1 : just show the balance
    // $${balance} -> the first $ is a normal dollar sign, ${balance} puts the value in
    { label: "Check Balance", run: () => alert(`Your Balance is $${balance}`) },
    {
        // option 2 : put money in
        label: "Deposit",
        run: () => {
            // prompt() always gives back text, so Number() turns "500" into 500
            // if the user types junk like "abc", Number gives NaN (Not a Number)
            let amount = Number(prompt("Enter amount to deposit : "));

            // !amount is true for 0, NaN and empty input, so all of those count as invalid
            // amount <= 0 also stops negative numbers
            if (!amount || amount <= 0) {
                alert("Invalid amount");
                // return stops this function right here, so the money is not added
                return;
            }
            // all good, add the amount to the balance (same as balance = balance + amount)
            balance += amount;
            alert(`Deposited! New Balance is $${balance}`);
        },
    },
    {
        // option 3 : take money out
        label: "Withdraw",
        run: () => {
            // ask how much and turn the text into a number
            let amount = Number(prompt("Enter amount to withdraw : "));

            // same check as deposit, no zero, no junk, no negatives
            if (!amount || amount <= 0) {
                alert("Invalid amount");
                return;
            }

            // can't take out more than what you have
            if (amount > balance) {
                alert("Not Sufficient Funds");
                return;
            }
            // all good, take the money out (same as balance = balance - amount)
            balance -= amount;
            alert(`Withdrawn! New Balance is $${balance}`);
        },
    },
    {
        // option 4 : exit
        // no run function here, just a flag that says "this one closes the app"
        label: "Exit",
        exit: true,
    },
];

// while (true) runs forever, until we hit a "break" inside it
// this is what brings the user back to the menu again and again
while (true) {
    // start building the menu text, "\n" means go to a new line
    let menu = "Choose an option:\n";
    // go through every action and add a line like "1. Check Balance"
    // i starts at 0 but people count from 1, so we show i + 1
    for (let i = 0; i < actions.length; i += 1) {
        menu += i + 1 + ". " + actions[i].label + "\n";
    }

    // show the menu in a popup and wait for the user to type something
    let input = prompt(menu);

    // if the user clicks Cancel, prompt gives null, so we leave the loop
    if (input == null) {
        break;
    }

    // turn the typed text into a number
    let choice = Number(input);

    // the choice is wrong if :
    // it's not a whole number (like 2.5 or "abc"), OR it's less than 1, OR bigger than the number of options
    if (!Number.isInteger(choice) || choice < 1 || choice > actions.length) {
        alert("Invalid Choice. Enter a number from 1 to " + actions.length);
        // continue skips the rest of this round and jumps back to the top, showing the menu again
        continue; // skip iteration
    }

    // the user typed 1 but arrays start at 0, so we take away 1 to get the right box
    let action = actions[choice - 1];
    // if this option is the exit one, say bye and leave the loop for good
    if (action.exit) {
        alert("Thank you. Bye!");
        break;
    }
    // otherwise run the function stored in that option
    action.run();
}
