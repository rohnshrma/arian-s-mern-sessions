const diceLinks = {
    1: `./Dice-1.svg`,
    2: `./Dice-2.svg`,
    3: `./Dice-3.svg`,
    4: `./Dice-4.svg`,
    5: `./Dice-5.svg`,
    6: `./Dice-6.svg`,
};

const d1 = document.querySelector(`#p1 > img`);
const d2 = document.querySelector(`#p2 > img`);

d1.src = diceLinks[1];
