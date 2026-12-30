console.log("Hello, JavaScript!");

//Create variables of different data types.
const name = "Egwu Oko";
let age = 50;
const isStudent = true;

// Print output on the console
console.log("Hello, " + name);

//Check each data type and print to console
console.log(typeof age);
console.log(typeof name);
console.log(typeof isStudent);

//Joining text and variable with a template literal
const message = `I am ${name} and I am ${age} years old.`;
console.log(message);

//Work out my birth year
const currentYear = new Date().getFullYear();
const birthYear = currentYear - age;
console.log(birthYear);
