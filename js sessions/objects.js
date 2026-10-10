// OBJECTS : used to store related information about ONE thing in key : value pairs
// An array is a list of things, an object is the details of one thing.
// Like an ID card : name, age, gender, all about one person, each with a label.
// {} curly brackets make an object, each pair is "key: value" and pairs are split with commas

// we make an object called rohan
let rohan = {
  // key "name" holds the string "rohan"
  name: "rohan",
  // key "age" holds the number 30
  age: 30,
  // key "gender" holds the string "male"
  gender: "male",
  // a key can also hold a function, then we call it a METHOD
  // calling rohan.info() will print the line below
  info: () => {
    console.log("my name is rohan");
  },
  // an ARROW function method
  // arrow functions don't get their own "this". They borrow "this" from outside the object.
  // outside of everything (in the browser) "this" is the window object, so this prints window
  ar: () => {
    console.log(this);
  },
  // a NORMAL function method
  // normal functions get their own "this", which is the object before the dot.
  // so rohan.an() prints the rohan object itself
  // lesson : if a method needs "this", use a normal function, not an arrow
  an: function () {
    console.log(this);
  },
};

// two ways to read a value from an object :
// dot notation -> rohan.age (easy and most used)
// console.log(rohan.age);
// bracket notation -> rohan["age"] (useful when the key is inside a variable or has spaces)
// console.log(rohan["age"]);

// calling a method : object name, dot, method name, and brackets to run it
// rohan.info();

// adding a new key later is easy, just assign it. Objects are changeable.
// rohan.isIndia = "yes";
// console.log(rohan);

// try these two to see the "this" difference between arrow and normal functions
// (they also print undefined after, because the methods don't return anything)
// console.log(rohan.ar());
// console.log(rohan.an());

// constructor function

// Problem : if we need 100 people, writing 100 objects by hand is painful.
// A constructor function is a stamp/mould. You make it once and stamp out many objects.
// By habit we start its name with a capital letter (Person, not person).

// function Person(name, age, gender) {
//   // when we use "new", JS makes an empty object {} for us and calls it "this"
//   // {} : this

//   // we put the values we received into that empty object
//   this.name = name;
//   this.age = age;
//   this.gender = gender;

//   // every object made from this mould also gets an info method
//   this.info = function () {
//     console.log(this.name);
//   };
//   // we don't need to write return, "new" gives back "this" on its own
// }

// "new" is the magic word : make an empty object, fill it using Person, hand it back
// let p1 = new Person("john doe", 23, "Male");

// prints the finished object
// console.log(p1);

// prints "john doe"
// p1.info();

// class
// static , semi-dynamic, dynamic
// A class is the modern, cleaner way to write the same mould.
// Below are 3 versions, from least flexible to most flexible.

// VERSION 1 : STATIC
// the values are written straight inside the class, so EVERY person is "john doe", 34, male
// not very useful if you want different people
// class Person {
//   name = "john doe";
//   age = 34;
//   gender = "male";

//   // a method inside a class, no "function" word needed
//   // careful : this prints the outside "name" variable, not the person's name.
//   // to read the person's own name you must write this.name
//   info() {
//     console.log(name);
//   }
// }
// let p1 = new Person();
// console.log(p1);

// p1.info();

// VERSION 2 : SEMI-DYNAMIC
// the object is made empty first, then we fill it later by calling takeValues
// works, but it's easy to forget the second step and end up with an empty person
// class Person {
//   takeValues(name, age, gender) {
//     this.name = name;
//     this.age = age;
//     this.gender = gender;
//   }
//   info() {
//     console.log(name);
//   }
// }
// let p1 = new Person();
// // still empty here
// console.log(p1);

// // now we fill it
// p1.takeValues("john doe", 34, "male");
// console.log(p1);
// p1.info();

// VERSION 3 : DYNAMIC (the right way)
// constructor runs AUTOMATICALLY the moment we write "new Person(...)"
// so the object is filled in one go
// class Person {
//   constructor(name, age, gender) {
//     this.name = name;
//     this.age = age;
//     this.gender = gender;
//   }
//   info() {
//     console.log(this.name);
//   }
// }
// let p1 = new Person("john doe", 34, "male");
// console.log(p1);
// p1.info();

// //

// INHERITANCE : a child class gets everything the parent class has, for free
// Parent : Animal (every animal has a name and can eat)
// class Animal {
//   constructor(name) {
//     this.name = name;
//   }

//   eat() {
//     console.log(`${this.name} is eating`);
//   }
// }

// //
// Child : Dog. "extends Animal" means Dog gets the name and eat() from Animal
// and then we add something only dogs do : bark()
// class Dog extends Animal {
//   bark() {
//     console.log(`${this.name} is barking`);
//   }
// }

// Dog has no constructor of its own, so it quietly uses Animal's constructor
// let d1 = new Dog("Tom");
// console.log(d1);

// bark comes from Dog, eat comes from Animal
// d1.bark();
// d1.eat();

// ---------- the code below is the live (running) version ----------

// the Person mould using a class
class Person {
  // constructor runs on its own when we say "new Person(...)"
  // it takes the three values and saves them inside the new object using "this"
  constructor(name, age, gender) {
    this.name = name;
    this.age = age;
    this.gender = gender;
  }
  // a method every Person gets, prints that person's own name
  info() {
    console.log(this.name);
  }
}
// make a real person from the mould
let p1 = new Person("john doe", 34, "male");
// prints Person { name: "john doe", age: 34, gender: "male" }
console.log(p1);
// prints "john doe"
p1.info();

//

// PARENT CLASS : Animal, every animal has a name and a type, and can eat
class Animal {
  constructor(name, type) {
    this.name = name;
    this.type = type;
  }

  // shared method, every child of Animal gets this
  eat() {
    console.log(`${this.name} is eating`);
  }
}

//
// CHILD CLASS : Dog takes everything from Animal and adds its own stuff
class Dog extends Animal {
  // Dog needs one extra thing (breed), so it has its own constructor
  constructor(name, breed, type) {
    // super() means "call the parent's constructor"
    // we let Animal set up name and type, we don't repeat that work here
    // RULE : in a child constructor, call super() BEFORE you touch "this"
    super(name, type);
    // now we add the dog only part
    this.breed = breed;
  }

  // methods only Dog has
  info() {
    console.log(this.name + " is a " + this.breed);
  }
  bark() {
    console.log(`${this.name} is barking`);
  }
}

// make a dog : name "Tom", breed "Labrador", type "dog"
// note : (name = "Tom") is not a special JS feature for naming arguments.
// it quietly makes a global variable called name and then passes "Tom".
// it works, but just writing "Tom" is the clean way.
let d1 = new Dog((name = "Tom"), "Labrador", "dog");
// prints Dog { name: "Tom", type: "dog", breed: "Labrador" }
console.log(d1);

// bark() comes from Dog
d1.bark();
// eat() is not inside Dog, so JS goes up to the parent Animal and finds it there
d1.eat();

// prints "Tom is a Labrador"
d1.info();

// MIXINS : a way to add features from many places into one class
// JS lets a class extend only ONE parent. But a smartphone is a phone AND a camera
// AND a music player. So we keep extra features in plain objects and copy them in.

// a plain object holding a camera feature
const Camera = {
  takePhoto() {
    console.log("Taking photo");
  },
};
// a plain object holding a music feature
const MusicPlayer = {
  playMusic() {
    console.log("Playing Music");
  },
};

// the main class only knows how to make calls
class SmartPhone {
  makeCall() {
    console.log("Making a call");
  }
}

// Object.assign(target, source1, source2) copies everything from the sources into the target
// SmartPhone.prototype is the shared "toolbox" that every SmartPhone object looks into
// so after this line every phone can also takePhoto() and playMusic()
Object.assign(SmartPhone.prototype, Camera, MusicPlayer);

// make a phone
let ph = new SmartPhone();

// its own method
ph.makeCall();
// copied in from Camera
ph.takePhoto();
// copied in from MusicPlayer
ph.playMusic();
