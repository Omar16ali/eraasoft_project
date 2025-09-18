// JavaScript function that takes a string and returns it reversed ==> Eraasoft == tfosaara
function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
console.log(reverseString("Eraasoft"));

// function that generates an array dynamically
function generateArray(n) {
  let arr = [];
  for (let i = 1; i <= n; i++) {
    arr.push(i);
  }
  return arr;
}
console.log(generateArray(5));

// Create a function that takes two number as input and return true if one
// of them is 15 or their summation is 15
function x(num1, num2) {
  return (num1 === 15 || num2 === 15 || (num1 + num2) === 15);
}
console.log(x(10, 5));
console.log(x(15, 1));
console.log(x(7, 8));

// Function to check if the given number is a perfect square or not.
// (Search for what is perfect square is.)
function y(square){
  let x = Math.sqrt(square);
  return (x * x === square);
}
console.log(y(4));
console.log(y(9));
console.log(y(16));
console.log(y(25));

// You have five variables x1, x2, x3, x4, x5 their values are initially (1, 2, 3,
// 4, 5). One of these variables is replaced with 0. You need to make a
// function that takes these five variables and checks which of them is
// replaced.
function findZero(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== i + 1) {
      return i + 1;
    }
  }
}
console.log(findZero([1, 2, 0, 4, 5]));
console.log(findZero([0, 2, 3, 4, 5]));

// Given a letter. If the letter is lowercase print this letter after converting it
// to uppercase. And if the letter is uppercase print this letter after
// converting it to lowercase.
function convertCase(letter) {
  if (letter === letter.toLowerCase()) {
    return letter.toUpperCase();
  } else {
    return letter.toLowerCase();
  }
}
console.log(convertCase("a"));
console.log(convertCase("A"));

// Create function that takes two numbers as input to calculate the sum of
// odd numbers greater than the first numbers and less than the second
// number.
function x(x1, x2) {
  let num = 0;
  for (let i = x1 + 1; i < x2; i++) {
    if (i % 2 !== 0) {
      num += i;
    }
  }
  return num;
}
console.log(x(1, 10));

// Function that takes a number n and then takes n numbers from the user
// (using prompt) and if the numbers that the user will enter contains 4 or 7
// then log to the console “It’s your lucky day” otherwise log “It’s not your
// lucky day”.
function luckyDay(n) {
  let lucky = false;
  for (let i = 0; i < n; i++) {
    let num = parseInt(prompt("Enter the number"));
    if (num === 4 || num === 7) {
      lucky = true;
    }
  }
  if (lucky) {
    console.log("It's your lucky day");
  } else {
    console.log("It's not your lucky day");
  }
}
luckyDay(1);

// Function that takes number N and then print all the divisors of this
// number. (You can search for what is the divisors is).
function x(n) {
  let x1 = [];
  for (let i = 1; i <= n; i++) {
    if (n % i === 0) {
      x1.push(i);
    }
  }
  return x1;
}
console.log(x(12));
console.log(x(15));
console.log(x(28));

// Given number N you have to print all prime number between 1 and n
// (Prime numbers are the number that are inly divisible by 1 and it self)
function printPrimes(n) {
  let primes = [];
  for (let i = 2; i <= n; i++) {
    let isPrime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) {
      primes.push(i);
    }
  }
  return primes;
}
console.log(printPrimes(10));
console.log(printPrimes(20));
console.log(printPrimes(30));

// Function that takes a number n and then takes n numbers from the user
// (using prompt) and count the sum of these numbers, how many odd
// numbers, how many even numbers.
function sumOddEven(n) {
  let sum = 0;
  let oddCount = 0;
  let evenCount = 0;
  for (let i = 0; i < n; i++) {
    let num = parseInt(prompt("Enter"));
    sum += num;
    if (num % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }
  console.log("Sum: " + sum);
  console.log("Odd count: " + oddCount);
  console.log("Even count: " + evenCount);
}
sumOddEven(1);

// Function takes number n, log to console n lines that describe PUM game.
function pumGame(n) {
  for (let i = 1; i <= n; i++) {
    let line = "";
    for (let j = 1; j <= 3; j++) {
      line += (i - 1) * 4 + j + " ";
    }
    line += "PUM";
    console.log(line);
  }
}
pumGame(3);

// Create function that takes two numbers that have to determine if the
// product of these two numbers will be positive or negative or zero.
function productSign(num1, num2) {
  let product = num1 * num2;
  if (product > 0) {
    return "Positive";
  } else if (product < 0) {
    return "Negative";
  } else {
    return "Zero";
  }
}
console.log(productSign(3, 4));
console.log(productSign(-3, 4));

// Create a function finalGrade(), which calculates the final grade of a
// student depending on two parameters: a grade for the exam and the
// number of completed projects.
// This function should take two arguments: grade for exam (from 0 to 100),
// number of completed projects (from 0 and above).
// This function should return a number (final grade). There are four types
// of final grades:
// • 100, if a grade for the exam is more than 90 or if the number of
// completed projects more than 10.
// • 90, if a grade for the exam is more than 75 and if the number of
// completed projects is minimum 5.
// • 75, if a grade for the exam is more than 50 and if the number of
// completed projects is minimum 2.
// • 0, in other cases
function x(Grade, Projects) {
  if (Grade > 90 || Projects > 10) {
    return 100;
  } else if (Grade > 75 && Projects >= 5) {
    return 90;
  } else if (Grade > 50 && Projects >= 2) {
    return 75;
  } else {
    return 0;
  }
}
console.log(x(95, 12));
console.log(x(80, 5));

// The end project 1

// Function that takes a number and return the left most digit of it.
function leftMostDigit(num) {
  let strNum = num.toString();
  return parseInt(strNum[0]);
}
console.log(leftMostDigit(12345));

// Create a program that takes an array count how many positive numbers,
// negative numbers, even numbers and odd numbers (By same order as
// written) (0 is not counted as positive or negative but it’s counted as an
// even number).
function countNumbers(arr) {
  let positiveCount = 0;
  let negativeCount = 0;
  let evenCount = 0;
  let oddCount = 0;
  for (let num of arr) {
    if (num > 0) {
      positiveCount++;
    } else if (num < 0) {
      negativeCount++;
    }
    if (num % 2 === 0) {
      evenCount++;
    } else {
      oddCount++;
    }
  }
  return [positiveCount, negativeCount, evenCount, oddCount];
}
console.log(countNumbers([1, -2, 3, 0, -5, 6]));

// Create a function that take array as an input this array may contains
// numbers or strings return the array contains only integers.
function filterIntegers(arr) {
  let integers = [];
  for (let item of arr) {
    if (Number.isInteger(item)) {
      integers.push(item);
    }
  }
  return integers;
}
console.log(filterIntegers([1, "a", 2, "b", 3, 4.5, 5]));

// Implement slice() function. Function that takes an array and perform the
// same thing that .slice() do.
function customSlice(arr, start, end) {
  let sliced = [];
  for (let i = start; i < end && i < arr.length; i++) {
    sliced.push(arr[i]);
  }
  return sliced;
}
console.log(customSlice([1, 2, 3, 4, 5], 1, 4));

// Create a function that takes an array of arrays with numbers. Return a
// new single array with the largest numbers of each.
function largestNumbers(arr) {
  let largest = [];
  for (let subArr of arr) {
    let max = Math.max(...subArr);
    largest.push(max);
  }
  return largest;
}
console.log(largestNumbers([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));

// Given a string S. Print the origin string if it’s not too long otherwise, print
// special abbreviation.
// Note: The string is called too long, if its length is strictly more than 10
// characters. If the string is too long then you have to print the string in the
// following manner:
// • Print the first character in the string.
// • Print number of characters between the first and the last characters
// • Print the last character in the string
function abbreviateString(str) {
  if (str.length > 10) {
    return str[0] + (str.length - 2) + str[str.length - 1];
  } else {
    return str;
  }
}
console.log(abbreviateString("Hello"));

// Function takes a string consisting of 4 characters determine if S consists of
// exactly two kinds of characters. Check if the string has exactly two
// different characters in which each of them appear two times in the string.
function checkTwoKinds(str) {
  if (str.length !== 4) {
    return false;
  }
  let charCount = {};
  for (let char of str) {
    charCount[char] = (charCount[char] || 0) + 1;
  }
  let values = Object.values(charCount);
  return values.length === 2 && values.every(count => count === 2);
}
console.log(checkTwoKinds("abab"));

// You will be given the final shape of an X O game you need to define which
// of the players win (x or o).
function checkWinner(board) {
  const lines = [
    [board[0][0], board[0][1], board[0][2]],
    [board[1][0], board[1][1], board[1][2]],
    [board[2][0], board[2][1], board[2][2]],
    [board[0][0], board[1][0], board[2][0]],
    [board[0][1], board[1][1], board[2][1]],
    [board[0][2], board[1][2], board[2][2]],
    [board[0][0], board[1][1], board[2][2]],
    [board[0][2], board[1][1], board[2][0]],
  ];
  for (let line of lines) {
    if (line.every(cell => cell === 'X')) {
      return 'X wins';
    }
    if (line.every(cell => cell === 'O')) {
      return 'O wins';
    }
  }
  return 'No winner';
}
console.log(checkWinner([['X', 'O', 'X'], ['O', 'X', 'O'], ['O', 'X', 'X']]));
console.log(checkWinner([['O', 'O', 'O'], ['X', 'X', 'O'], ['X', 'O', 'X']]));
console.log(checkWinner([['X', 'O', 'X'], ['O', 'X', 'O'], ['O', 'X', 'O']]));

// Create a function that takes an array and a character that returns the first
// and the last index of this character.
function firstAndLastIndex(arr, char) {
  let firstIndex = arr.indexOf(char);
  let lastIndex = arr.lastIndexOf(char);
  return [firstIndex, lastIndex];
}
console.log(firstAndLastIndex(['a', 'b', 'c', 'a', 'd'], 'a'));

// Function gets an array and a number check if this number can be
// obtained by adding some consecutive elements in this array.
function canBeObtained(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    for (let j = i; j < arr.length; j++) {
      sum += arr[j];
      if (sum === target) {
        return true;
      }
    }
  }
  return false;
}
console.log(canBeObtained([1, 2, 3, 4, 5], 9));

// The end project 2