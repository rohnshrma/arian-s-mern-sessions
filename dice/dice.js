const diceLinks = {
    1: `./images/Dice-1.svg.webp`,
    2: `./images/Dice-2.svg.webp`,
    3: `./images/Dice-3.svg.webp`,
    4: `./images/Dice-4.svg.webp`,
    5: `./images/Dice-5.svg.webp`,
    6: `./images/Dice-6.svg.webp`,
};

const wnColour = `turquoise`;
const tiColour = `beige`;
const tiLblCol = `rosybrown`;

const h1 = document.querySelector(`h1`);
const h2 = document.querySelector(`h2`);
const l1 = document.querySelector(`#p1 > h3`);
const l2 = document.querySelector(`#p2 > h3`);
const d1 = document.querySelector(`#p1 > img`);
const d2 = document.querySelector(`#p2 > img`);

let p1 = 6;
let p2 = 6;
let wn = 0;

d1.src = diceLinks[p1];
d2.src = diceLinks[p2];

h2.addEventListener(`click`, playGame);
document.addEventListener(`keydown`, (e) => {
    if ((e.key = `Spaace`)) playGame();
});

function playGame() {
    roll();
    updateDice();
    highlightWinner();
}

function roll() {
    p1 = Math.round(Math.random() * 6) || 1;
    p2 = Math.round(Math.random() * 6) || 1;
    switch (true) {
        case p1 > p2: {
            wn = 1;
            break;
        }
        case p1 < p2: {
            wn = 2;
            break;
        }
        case p1 === p2: {
            wn = 0;
            break;
        }
    }
    console.log(p1, p2, wn);
}

function updateDice() {
    d1.src = diceLinks[p1];
    d2.src = diceLinks[p2];
}

function highlightWinner() {
    if (wn === 1) {
        l1.style.color = wnColour;
        d1.style.backgroundColor = wnColour;
        l2.style.color = ``;
        d2.style.backgroundColor = ``;
        h1.textContent = `Player 1 won.`;
    } else if (wn === 2) {
        l1.style.color = ``;
        d1.style.backgroundColor = ``;
        l2.style.color = wnColour;
        d2.style.backgroundColor = wnColour;
        h1.textContent = `Player 2 won.`;
    } else if (wn === 0) {
        l1.style.color = tiLblCol;
        d1.style.backgroundColor = tiColour;
        l2.style.color = tiLblCol;
        d2.style.backgroundColor = tiColour;
        h1.textContent = `Tied.`;
    }
}
