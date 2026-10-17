let text = `Level`; // prompt(`level`)
text = text.toLowerCase();
let isPalin = true;

for (let i = 0; i < text.length / 2; i++) {
    if (text[i] !== text.at(-i - 1)) {
        isPalin = false;
        break;
    }
}

console.log(isPalin);

let secret = Math.floor(Math.random() * 100) + 1;
let i = 1;
console.log(secret);
// while (i <= 10) {
//     let message =
//         i === 1 ? `Guess Number: ${i}` : `Try again. Guess Number: ${i}`;
//     let guess = prompt(message);
//     if (guess == secret) {
//         console.log(`That's right!`);
//         break;
//     }
//     if (guess > secret) {
//         console.log(`Too high!`);
//     }
//     if (guess < secret) {
//         console.log(`Too low!`);
//     }
//     i++;
// }

// Make a small app that shows a menu, takes a number, checks it is valid, runs that option, and comes back to the menu until the user picks Exit. Build the menu from a list of options, where each option has a label and a function. To add a new option, you should only add one more item to the list.

const menu = [
    { id: 1, item: `check` },
    { id: 2, item: `withdrawal` },
    { id: 3, item: `deposit` },
    { id: 4, item: `exit` },
];

while (true) {
    let value = Number(prompt(`Choose menu option: ${JSON.stringify(menu)}`));
    if (value === 4) {
        alert(`Done.`);
        break;
    } else {
        alert(`Completed ${menu.find((func) => func.id === value).item}.`);
    }
}
