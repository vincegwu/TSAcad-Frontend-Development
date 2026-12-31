// Declare an array and print the first item and the length of array.
const hobbies = ["reading", "singing", "coding", "chess", "watching TV"];
console.log(hobbies[0]);
console.log(hobbies.length);

// Add an item to the array.
hobbies.push("dancing");
console.log(hobbies);

// Remove an item from the array.
hobbies.pop();
console.log(hobbies);

// Change the first item in the array by its index.
hobbies[0] = "jogging";
console.log(hobbies);

// Write a for loop that prints numbers 1 to 10.
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

// Print the times table of a number using a loop.
const n = 9;
for (let i = 1; i <= 12; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
}

// Use a loop to print every item in an array.
for (const hobby of hobbies) {
    console.log("I enjoy " + hobby);
}

// Use a while loop to count down from 5 to 1 and print out Go!
let countdown = 5;
while (countdown > 0) {
    console.log(countdown);
    countdown--;
}

console.log("Go!");

// Loop through an array of numbers and add them to find a total.
const scores = [20, 25, 9, 38, 79];
let total = 0;

for (const score of scores) {
    total += score;
}

console.log(total);

// Find the average of the scores.
const average = total / scores.length;
console.log(average);

// Find the total value of scores above 15.
let totalAbove15 = 0;
for (const score of scores) {
    if (score > 15){
        totalAbove15 += score;
    }
}

console.log(totalAbove15);