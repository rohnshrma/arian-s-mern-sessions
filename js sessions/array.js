// ARRAYS : used to store multiple values of same or different data types
// ORDERED, INDEXED, CHANGEABLE AND ALLOWS DUPLICATES
// [] are used to create an array where values are divided with commas ","

// Think of an array like a train. Every box (coach) holds one value,
// and every box has a number painted on it starting from 0, not 1.
// ORDERED    -> the values stay in the same order you put them in
// INDEXED    -> you can reach any value by its box number, like marks[0]
// CHANGEABLE -> you can add, remove or replace values any time
// DUPLICATES -> the same value can sit in many boxes (34 shows up 3 times here)

// we make an array called "marks" with 6 numbers inside it
// box numbers (index) : 0   1   2  3   4   5
var marks = [34, 34, 2, 33, 34, 23];

// add a new/s value at the end of an array
// push() sticks one or more values at the END of the array
// here we add 6 more numbers, so marks now has 12 values
marks.push(34, 45, 23, 3, 2, 3);
// print the array so we can see what changed
console.log(marks);

// add a new/s value at the start of an array
// unshift() is the opposite of push, it adds values at the START
// 999 becomes the first value, 1000 the second, and everything else moves right by 2
marks.unshift(999, 1000);
console.log(marks);

// removes last item from an array
// pop() throws away the LAST value (here the last 3 goes away)
// it doesn't need anything inside the brackets
marks.pop();
console.log(marks);

// removes first item from an array
// shift() throws away the FIRST value (here 999 goes away)
// remember : push/pop work on the end, unshift/shift work on the start
marks.shift();
console.log(marks);

// add new items at  specific positions
// splice() is the swiss knife of arrays, it can add AND remove from the middle
// splice(where to start, how many to delete, ...what to put in)
// here : go to index 2, delete 0 items, and put 123321 and 454545 there
marks.splice(2, 0, 123321, 454545); // index, delete count , new items

console.log(marks);

// delete items
// same splice, but this time : go to index 2 and delete 2 items, add nothing
// so the two numbers we just added get removed again
marks.splice(2, 2);
console.log(marks);

// reverse() flips the array, the last value becomes first and first becomes last
// careful : it changes the original array, it doesn't make a copy
marks.reverse();
console.log(marks);

// return item at the specified index
// at(4) gives the value in box number 4 (which is the 5th value)
// at() also takes negative numbers : marks.at(-1) gives the last value
console.log(marks.at(4));

// join() glues all values into ONE string with whatever you give in between
// [1, 2, 3].join("-") gives "1-2-3"
console.log(marks.join("-"));

// callback

// A callback is just a function that you hand over to another function,
// so that the other function can call it later when it needs it.
// Like giving your phone number to a shop : they call you back when the order is ready.

// a normal function : give it a year of birth, it gives back the age
function ageCalc(yob) {
  // new Date() is today's date, getFullYear() takes out just the year (like 2026)
  // today's year minus birth year = age
  return new Date().getFullYear() - yob;
}

// this function takes 3 things :
// avg_age -> how long people usually live
// yob     -> year of birth
// ageFn   -> a FUNCTION that knows how to work out the age (this is the callback)
function lifeSpan(avg_age, yob, ageFn) {
  // we call the function we were given, ageFn(yob), to get the age
  // then avg_age minus age = years left, and we print it using a template string
  console.log(`Years left to live : ${avg_age - ageFn(yob)}`);
}

// we pass ageCalc WITHOUT brackets, because we are handing over the function itself,
// not running it. lifeSpan will run it on its own inside.
lifeSpan(90, 1999, ageCalc);

// same thing, but instead of a named function we write a small arrow function right here
// (yob) => new Date().getFullYear() - yob   is a short way of writing the ageCalc function
lifeSpan(90, 1999, (yob) => new Date().getFullYear() - yob);

// create a new array storing double of the array

// an empty array, we will fill it with doubled numbers
var doubles = [];

// WAY 1 : the old school for loop
// start i at 0, keep going while i is less than how many items there are, add 1 each time
// marks[i] * 2 doubles the current value, and push puts it in the doubles array
// for (var i = 0; i < marks.length; i += 1) {
//   doubles.push(marks[i] * 2);
// }

// WAY 2 : forEach
// forEach goes through every value one by one and runs our arrow function on it
// "mark" is just a name we picked for the current value
// forEach gives nothing back, so we still need the doubles array to collect results
// marks.forEach((mark) => doubles.push(mark * 2));

// WAY 3 : map (the best way for this job)
// map goes through every value, runs our function, and gives back a BRAND NEW array
// with whatever our function returned. The original marks array stays untouched.
// let dbls = marks.map((mark) => mark * 2);

// print the new doubled array
// console.log(dbls);

// a common mistake : using map to find even numbers
// map always gives an array of the SAME length, so here you get true/false for each value
// like [true, true, false, ...] and not the actual even numbers
// let evens = marks.map((mark) => mark % 2 === 0);
// console.log(evens);

// the right tool is filter
// filter keeps only the values where our function says true and throws the rest
// mark % 2 === 0 means "divide by 2 and the remainder is 0", which means the number is even
// let evens = marks.filter((mark) => mark % 2 === 0);
// console.log(evens);

// sort() puts values in order. For numbers we MUST give it a compare function.
// Without it, sort treats numbers like words, so 100 comes before 9 (because "1" comes before "9").
// (a, b) => a - b  means small to big (ascending)
marks.sort((a, b) => a - b);
console.log(marks);
// (a, b) => b - a  means big to small (descending)
marks.sort((a, b) => b - a);
console.log(marks);

// find() gives back the FIRST value that passes the test (first even number here)
// if nothing passes, you get undefined
console.log(marks.find((mark) => mark % 2 === 0));
// findIndex() is the same, but gives the box number (index) of that value instead
// if nothing passes, you get -1
console.log(marks.findIndex((mark) => mark % 2 === 0));
// findLastIndex() starts looking from the END and gives the index of the last match
console.log(marks.findLastIndex((mark) => mark % 2 === 0));

// flip the array again and print it
// reverse() also gives back the same array, that's why we can print it directly
console.log(marks.reverse());

// reduce() squeezes the whole array down to ONE single value (like a total)
// it carries a running result from one step to the next
// when we don't give a starting value :
// pv (previous value) starts as the first item, cv (current value) starts as the second
// each round : whatever we return becomes the new pv for the next round
// pv : arr[0]
// cv : arr[1]
console.log(marks.reduce((pv, cv) => pv + cv));

// chaining : the output of one method goes straight into the next one
// step 1 : filter keeps only odd numbers (remainder is not 0 when divided by 2)
// step 2 : reduce adds all those odd numbers together
console.log(marks.filter((mark) => mark % 2 !== 0).reduce((pv, cv) => pv + cv));

// here we give reduce a starting value (the 0 at the end)
// so "sum" starts at 0 and cv starts from the very first item
// sum : initial value
// cv : arr[0]
// HEADS UP : this one prints undefined, not the total. Two reasons :
// 1. "sum + cv" adds them but doesn't save it anywhere
// 2. there is no "return", and reduce only remembers what you RETURN
// the working version would be :
// marks.reduce((sum, cv) => { if (cv % 2 !== 0) { sum += cv; } return sum; }, 0)
console.log(
  marks.reduce((sum, cv) => {
    if (cv % 2 !== 0) {
      sum + cv;
    }
  }, 0),
);

// reduce doesn't have to give a number, it can build an object too
// here we count how many times each letter shows up in a sentence
let txt = "hello world";

// split("") breaks the string into an array of single letters : ["h","e","l","l","o"," ",...]
// count starts as an empty object {} (see the {} at the very end)
// cv is the current letter
let charcount = txt.split("").reduce((count, cv) => {
  // if this letter is already inside the object, add 1 to its count
  if (count[cv]) {
    count[cv] += 1;
  } else {
    // first time we see this letter, so we start its count at 1
    count[cv] = 1;
  }

  // ALWAYS return the object, so the next round gets the updated one
  return count;
}, {});

// prints something like { h: 1, e: 1, l: 3, o: 2, " ": 1, w: 1, r: 1, d: 1 }
console.log(charcount);

// some() asks : "is there AT LEAST ONE value that passes?"
// it stops as soon as it finds one and gives true, otherwise false
var isThereEven = marks.some((mark) => mark % 2 === 0);
console.log(isThereEven);

// every() asks : "do ALL the values pass?"
// it stops as soon as one fails and gives false, otherwise true
var areAllEven = marks.every((mark) => mark % 2 === 0);
console.log(areAllEven);
