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
