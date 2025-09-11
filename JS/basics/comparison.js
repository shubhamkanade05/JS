// console.log(3 > 2)  // true
// console.log(3 < 2)  // false
// console.log(3 >= 2) // true
// console.log(3 <= 2) // false
// console.log(3 == 2) // false
// console.log(3 != 2) // true

console.log("3" == 3) // true
console.log("3" === 3) // false
console.log("3" !== 3) // true
// // == -> value based comparison
// // === -> value + type based comparison
// // != -> value based comparison
// // !== -> value + type based comparison
// console.log(0 == false) // true
// console.log(0 === false) // false
// console.log(1 == true) // true

console.log("2" > 1) // true
console.log(typeof("2")) // string
// // "2" -> 2 (string to number conversion) **
// // when we use >, <, >=, <= -> JS converts the string to number and then compares **

console.log(null > 0) // false
console.log(null == 0) // false
console.log(null >= 0) // true
// // null -> 0 (only for >=, <= comparison)
// // null is only equal to undefined
// // null is not equal to anything else

console.log(undefined == null) // true **
console.log(undefined === null) // false
console.log(undefined > 0) // false
console.log(undefined < 0) // false
console.log(undefined >= 0) // false
// // undefined is only equal to null **
// // undefined is not equal to anything else
// // for all comparison with undefined, the result is false    
// // except undefined == null which is true
