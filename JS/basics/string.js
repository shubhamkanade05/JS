const name = "Shubham";
const age = 25;
// console.log(name + age + " Value"); 
console.log(`My name is ${name} and my age is ${age}`); // template string

const myName = new String("Shubham-sk-comp");
console.log(myName[3]);
console.log(myName.__proto__); // String.prototype
console.log(myName.length);
console.log(myName.toLocaleUpperCase());
console.log(myName.toLocaleLowerCase());
console.log(myName.slice(0,4));
console.log(myName.split("h"));
console.log(myName.replace("ham", "Kumar"));
console.log(myName.charAt(3));
console.log(myName.indexOf("u"));

const newString = myName.substring(0,4);
console.log(newString);

const newString1 = "  Shubham  ";
console.log(newString1);
console.log(newString1.trim());

const url  = "https://shubham.com/shubham%20kanade";// space is represented as %20 in url

console.log(url.replace("%20", "-"));

console.log(url.includes("shubham"));
console.log(url.includes("sp"));

console.log(myName.split("-"));
console.log(myName.split(" "));







