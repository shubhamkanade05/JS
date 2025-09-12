// Primitive data types

// 7 primitive data types in JavaScript
// number, BigInt, string, boolean, null, undefined, symbol
// symbol -> to make unique values
// null -> standalone type, empty value
// undefined -> variable is declared but not assigned any value
// BigInt -> to store large numbers

// Non-primitive data types(reference types)
// object, array, function

// In JavaScript, everything is an object except for primitive data types
// object -> key-value pairs
// array -> ordered list of values
// function -> reusable block of code   
// In JavaScript, functions are also objects
// In JavaScript, arrays are also objects

// In JavaScript, we can use typeof operator to check the data type of a variable
// typeof null -> object (this is a bug in JS, null is not an object)
// typeof array -> object
// typeof function -> function
// typeof NaN -> number (NaN is a special value in JavaScript that represents Not-a-Number)

const score = false;
console.log(typeof score); // boolean

const score1 = 34.4;
console.log(typeof score1); // number

const isLoggedIn = true;
console.log(typeof isLoggedIn); // boolean

const outsideTemp = null;
console.log(typeof outsideTemp); // object (this is a bug in JS, null is not an object)

let userEmail; // variable is declared but not assigned any value
console.log(typeof userEmail); // undefined

const id = Symbol("123");
const anotherid = Symbol("123");
console.log(id === anotherid); // false, symbols are unique

const bigNumber = 123456789012345678901234567890n; // n at the end to denote BigInt
console.log(typeof bigNumber); // bigint

// Non-primitive data types

const heros = ["shaktiman", "naagraj", "doga"]; // array
let myObj = { // object
    name: "shubham", 
    age: 25, 
    isLoggedIn: true
};
console.log(typeof myObj); 

const myFunction = function() { // function
    console.log("hello world");
  
}
console.log(typeof myFunction);

// https://262.ecma-international.org/5.1/#sec-11.4.3
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/typeof

// -------------------------------------*Memory*---------------------------------------

//            Stack(Primitive)                      |          Heap memory(Non-primitive)
//                                                  |
//"Primitive" data types are stored in stack memory | "Non-primitive" data types are stored in heap 
//                                                  | // memory
//                                                  |
//Stack memory is "faster" than heap memory         | Heap memory is "slower" than stack memory
//                                                  |
//Stack memory is used for "static" memory          | Heap memory is used for "dynamic" memory 
//allocation                                        | //allocation 
//                                                  |
// in stack we get copy of the value                | in heap we get reference of the value


let myYouTubeChannel = "Codevolution"; // stored in stack memory
let anotherYouTubeChannel = myYouTubeChannel;
anotherYouTubeChannel = "Codevolution2"; // stored in stack memory
console.log(myYouTubeChannel); // Codevolution
console.log(anotherYouTubeChannel); // Codevolution2

let userOne = {
    email: "shubham@google.com",
    upi: "shubham@upi"
}
let userTwo = userOne; // userTwo is a reference to userOne, both are stored in heap memory
userTwo.email = "shubhamc@mail.com"; // changing the email property of userTwo

console.log(userOne.email); 
console.log(userTwo.email); 
// both will reflect the change because both are referencing the same object in heap memory

// In stack memory, we get copy of the value
// In heap memory, we get reference of the value