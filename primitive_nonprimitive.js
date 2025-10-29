// Primitive Data Types
console.log();
console.log("Primitive Data Types-------------------");
console.log();
// 1. String
let personname = "Manoj";
console.log(typeof personname);

// 2. Number
let age = 21;
console.log(typeof age);

// 3. Boolean
let isStudent = true;
console.log(typeof isStudent);

// 4. Undefined
let marks;
console.log(typeof marks);

// 5. Null
let score = null;
console.log(typeof score);

// 6. Symbol
let id = Symbol("userId");
console.log(typeof id);

// 7. BigInt
let bigNumber = 12345678901234567890n;
console.log(typeof bigNumber);

// Non - Primitive Data Types
console.log();
console.log("Primitive Data Types-------------------");
console.log();
// 1. Object
let person = { name: "Manoj", age: 21 };
console.log(typeof person); // object
console.log(person.name); // Manoj

// 2. Array
let fruits = ["apple", "banana", "mango"];
console.log(typeof fruits); // object (arrays are objects)
console.log(fruits[1]); // banana

// 3. Function
function greet() {
  console.log("Hello Manoj!");
}
console.log(typeof greet); // function
greet(); // Hello Manoj!

// 4. Date
let today = new Date();
1;
console.log(typeof today); // object
console.log(today); // current date & time

// 5. RegExp
let pattern = /manoj/i;
console.log(typeof pattern); // object
console.log(pattern.test("I am Manoj")); // true
console.log();
