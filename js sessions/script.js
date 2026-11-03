// output

// console.log("hello world");

// alert("hello world");

// window.alert("hello world");

// document.write("<h1>hello world this is write</h1>");

// input

// prompt("Enter your name:", "username");

// variables : empty containers used to store data,having a label on them known as a variable name
// or identifier

// declaration : creating a box in the memory
// assignment : putting a value in the declared value for the first time
// reassignment  :  replacing the existing value

// how to create a variable?
// var, let and const keywords are used to create a variable

// c, c++, java etc

// int age = 34;
// int => data type
// age => variable name
// =   => assignment operator
// 34  => value

// javascript

// var /  let / const age = 34;

// var allows redeclaration within same scope

var age; // declaration
age = 34; // initialization

var age = 45;

// let doesn't allows redecalaration within the same scope (block scoped)
// supports re assignment

let myage; //declaration
myage = 34; // initialization

function hellworld() {
  let myage = 56;
}

// const : doesn't support redeclaration  within same scope (block scoped)
// no  re assignment

// const pi; // cannot keep it uninitialized

// const pi = 3.14;

// pi = 23; // no re assignment

// const pi = 100; // no re declaration

// no space
// cannot start with a number but can include or end with a number
// cannot start,  include or end with a special symbol except "_" and "$"
// DO not use reserved keywords as variable name (but can be used in variable name)

// reserved keyword list

// var for = 34;
var forever = 34;

// start variable name with lowercase letters
// in case of multiword variable name use
// normal  casing : helloworldmynameis
// camelCasing : helloWorldMyNameIs
// snake_casing : hello_world_my_name_is

// data types

// primitve data types

// string : sequence of characters enclosed in single, double quotes or backticks
// boolean / bool : true / false
// Number : int / float
// undefined : unintentional absence of value
// null : intentional absence of value

var x;
console.log(x);
x = 23;
console.log(x);

var y = null;
console.log(y);

y = 23;

console.log(y);

// complex data / reference data types

// functions
// arrays
// objects

var a = 10;
var b = a; // b = copy of value of a (10)

console.log(a, b);

a = 100;
console.log(a, b);

var marks = [2, 23, 23, 34];
var yourMarks = marks;

console.log(marks, yourMarks);

yourMarks[0] = 1000;

console.log(marks, yourMarks);
