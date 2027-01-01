// Greet function with a default value.
function greet(name = "Guest"){
    return `Hello, ${name}!`;
}

console.log(greet("Vincent"));
console.log(greet("Perpetual"));
console.log(greet());

// Addition function with a return value
function add(a, b){
    return a + b;
}

const result = add(2, 7);
console.log(result);
console.log(add(7, 9));

// Discount calculator
function getDiscount(price, percent) {
    const discount = price * (percent / 100);
    return price - discount;
}

console.log(getDiscount(5000, 5));

// Adult Age checker
function isAdult(age) {
    if (age >= 18) {
        return true;
    }
    else {
        return false;
    }
}

console.log(isAdult(14));

const isMinor = (age) => age < 18;
console.log(isMinor(14));

const addNumber = (a, b) => a + b;
console.log(addNumber(16, 19));

