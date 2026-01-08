// -----------------solution : 1 start----------------------
const reverseString = (str) => {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
  }
  return reversed;
};

console.log(reverseString("hello"));
// -----------------solution : 1 end----------------------

// -----------------solution : 2 start----------------------
const countVowels = (str) => {
  let count = 0;
  for (i = 0; i < str.length; i++) {
    if (
      str[i] == "a" ||
      str[i] == "e" ||
      str[i] == "i" ||
      str[i] == "o" ||
      str[i] == "u"
    ) {
      count++;
    }
  }
  return count;
};

console.log(countVowels("programming"));
// -----------------solution : 2 end----------------------

// -----------------solution : 3 start----------------------
const palindrome = (str) => {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }

  if (str === reversed) {
    return true;
  } else {
    return false;
  }
};

console.log(palindrome("madam"));
console.log(palindrome("hello"));
// -----------------solution : 3 end----------------------

// -----------------solution : 4 start----------------------
const findMaxNumber = (numbers) => {
  let max = numbers[0];

  for (const num of numbers) {
    if (num > max) {
      max = num;
    }
  }
  return max;
};

const array = [5, 1, 9, 3];
console.log(findMaxNumber(array));
// -----------------solution : 4 end----------------------

// -----------------solution : 5 start----------------------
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
// -----------------solution : 5 end----------------------

// -----------------solution : 6 start----------------------
const sumOfNumbers = (numbers) => {
  let sum = 0;
  for (const num of numbers) {
    sum += num;
  }
  return sum;
};

const array_6 = [1, 2, 3, 4];
console.log(sumOfNumbers(array_6));
// -----------------solution : 6 end----------------------

// -----------------solution : 7 start----------------------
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
// -----------------solution : 7 end----------------------

// -----------------solution : 8 start----------------------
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
// -----------------solution : 8 end----------------------

// -----------------solution : 9 start----------------------
const factorial = (number) => {
  let result = 1;
  for (let i = 1; i <= number; i++) {
    result = result * i;
  }
  return result;
};

console.log(factorial(5));
// -----------------solution : 9 end----------------------

// -----------------solution : 10 start----------------------
const pingPong = (number) => {
  for (let i = 1; i <= number; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
};

pingPong(20);
// -----------------solution : 10 end----------------------
