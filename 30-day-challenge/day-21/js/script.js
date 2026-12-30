//Operators
let n = 20;
n += n;
console.log(n);

n++;
console.log(n);

//Building a voting checker
let input = prompt('Enter your age.');
let age = Number(input);

if (input === null || input.trim() === "") {
    console.log("You didn't enter any value");
}

else if (isNaN(age) || age < 0) {
    console.log("Please enter a valid age.");
}

else if (age >= 18) {
    console.log("You can vote.");
}

else {
    console.log("You are too young to vote.");
}


//Building a grade program
let input1 = prompt("Enter Your Score.");
let score = Number(input1);

if (input1 === null || input1.trim() === "") {
    console.log("You didn't enter any value");
}

else if (isNaN(score) || score < 0 || score > 100) {
    console.log("Please enter a valid score.");
}

else if (score >= 70) {
    console.log("Grade A");
}
else if (score >= 60) {
    console.log("Grade B");
}
else if (score >= 55) {
    console.log("Grade C");
}

else if (score >= 50) {
    console.log("Grade D");
}

else if (score >= 45) {
    console.log("Grade E");
}

else {
    console.log("Keep Practising");
}