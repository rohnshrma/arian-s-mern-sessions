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
while (i <= 10) {
    let message =
        i === 1 ? `Guess Number: ${i}` : `Try again. Guess Number: ${i}`;
    let guess = prompt(message);
    if (guess == secret) {
        console.log(`That's right!`);
        break;
    }
    if (guess > secret) {
        console.log(`Too high!`);
    }
    if (guess < secret) {
        console.log(`Too low!`);
    }
    i++;
}
