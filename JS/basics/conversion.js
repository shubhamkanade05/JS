let score = "33abc"

console.log(typeof(score))
let valueInNumber = Number(score)
console.log(valueInNumber)

// NaN -> Not a Number
// NaN is a type of number in JS
// "33abc" cannot be converted into a number
// "33" can be converted into a number
// true -> 1, false -> 0

let LoggedIn = 1
let booleanLoggedIn = Boolean(LoggedIn)
console.log(booleanLoggedIn)

// 0, "", null, undefined, NaN -> false
// everything else is true

let number = 33
let stringNumber = String(number)
console.log(stringNumber)
console.log(typeof(stringNumber))

// 33 -> "33"
// true -> "true"