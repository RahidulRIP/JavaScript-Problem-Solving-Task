// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

// Example:

// Input: [1, 2, 3, 4, 5, 6]
// Output: [2, 4, 6]

// solution: 7
const findEvenNumbers = (numbers) => {
  const evenNumbers = [];
  for (num of numbers) {
    if (num % 2 === 0) {
      evenNumbers.push(num);
    }
  }
  return evenNumbers;
};

const array_7 = [1, 2, 3, 4, 5, 6];
console.log(findEvenNumbers(array_7));
