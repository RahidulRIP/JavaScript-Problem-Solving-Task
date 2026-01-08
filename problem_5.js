// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

// Example:

// Input: [1, 2, 2, 3, 4, 4]
// Output: [1, 2, 3, 4]

const removeDuplicates = (numbers) => {
  let result = [];

  for (const num of numbers) {
    if (!result.includes(num)) {
      result.push(num);
    }
  }
  return result;
};

const array_5 = [1, 2, 2, 3, 4, 4];

console.log(removeDuplicates(array_5));
