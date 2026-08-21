// 1. Print numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 2. Function that returns the sum of an array
function sumArray(numbers) {
  return numbers.reduce((sum, number) => sum + number, 0);
}

console.log(sumArray([1, 2, 3, 4, 5]));

// 3. Function to find the largest number
function findLargest(numbers) {
  return Math.max(...numbers);
}

console.log(findLargest([10, 5, 25, 8]));

// 4. Function to check even or odd
function evenOrOdd(number) {
  return number % 2 === 0 ? "Even" : "Odd";
}

console.log(evenOrOdd(6));
console.log(evenOrOdd(7));

// 5. Function to reverse a string
function reverseString(str) {
  return str.split("").reverse().join("");
}

console.log(reverseString("Hello"));

// 6. Merge two arrays using spread operator
const a = [1, 2];
const b = [3, 4];

const merged = [...a, ...b];

console.log(merged);

// 7. Use filter to return even numbers
const numbers = [1, 2, 3, 4, 5, 6];

const evenNumbers = numbers.filter(number => number % 2 === 0);

console.log(evenNumbers);

// 8. Use template literals
const name = "Alice";
const msg = `Hello ${name}, welcome!`;

console.log(msg);

// 9. Rewrite function using arrow function
const greet = (name) => {
  return `Hello, ${name}`;
};

console.log(greet("Alice"));

