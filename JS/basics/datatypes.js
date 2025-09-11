"use strict"; //treat all JS as newer version

// alert("3 + 4"); //we are using node JS, not browser 

let name = "Shubham";
let age = 25;
let isLoggedIn = true;

// number => 2 to power 53
// bigint => 2 to power 64
// string => "Shubham", 'Shubham', `Shubham`
// boolean => true, false
// null => empty value : stand alone type 
// undefined => variable is declared but not assigned
// symbol => unique and immutable value

// Primitive Data Types
// number, bigint, string, boolean, null, undefined, symbol


// non-primitive data types
// object, array, function


console.log(typeof name); // string
console.log(typeof age); // number
console.log(typeof isLoggedIn); // boolean
console.log(typeof null);   // object (this is a bug in JS, null is not an object)
console.log(typeof undefined); // undefined
console.log(typeof Symbol("id")); // symbol 
console.log(typeof BigInt(123456789012345678901234567890)); // bigint

// Example of null and undefined
let emptyValue = null; // explicitly set to null
let notAssigned; // declared but not assigned, hence undefined
console.log(emptyValue); // null
console.log(notAssigned); // undefined

// Example of symbol
let uniqueId = Symbol("id");
let anotherUniqueId = Symbol("id");
console.log(uniqueId === anotherUniqueId); // false, symbols are unique

