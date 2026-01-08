// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

// Example:

// Input: "hello world"
// Output: "Hello World"

const capitalizeFirstLetter = (str) => {
  const words = str.split(" ");
  let capitalizeWords = [];

  for (const word of words) {
    if (word.length === 0) {
      continue;
    }
    capitalizeWords.push(word[0].toUpperCase() + word.slice(1));
  }
  return capitalizeWords.join(" ");
};

console.log(capitalizeFirstLetter("hello world"));
