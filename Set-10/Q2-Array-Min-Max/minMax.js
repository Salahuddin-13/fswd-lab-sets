// JavaScript function to find the maximum and minimum values in an array

function findMinMax(arr) {
  if (!Array.isArray(arr) || arr.length === 0) {
    throw new Error('Input must be a non-empty array of numbers');
  }

  let min = arr[0];
  let max = arr[0];

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] < min) min = arr[i];
    if (arr[i] > max) max = arr[i];
  }

  return { min, max };
}

const numbers = [42, 17, 89, 3, 64, 25];
const result = findMinMax(numbers);
console.log('Array:', numbers);
console.log(`Minimum: ${result.min}, Maximum: ${result.max}`);

module.exports = { findMinMax };
