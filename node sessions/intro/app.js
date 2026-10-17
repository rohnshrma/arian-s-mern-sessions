import bmiCalc, { addition } from "./calculator.js";
import formatRupee, { withGst, GST } from "./math.js";

console.log(formatRupee(withGst(15000)));
console.log(`GST rate is ${GST * 100}%`);

let res = bmiCalc(1.8, 100);
console.log(res);

let ad = addition(12, 23);
console.log(ad);
