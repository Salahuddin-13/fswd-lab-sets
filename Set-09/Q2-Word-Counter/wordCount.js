// JavaScript function to count the number of words in a given string

function countWords(str) {
  if (typeof str !== 'string' || str.trim() === '') {
    return 0;
  }
  return str.trim().split(/\s+/).length;
}

const sampleText = 'Full Stack Web Development with React and Node.js';
console.log(`Text: "${sampleText}"`);
console.log(`Word Count: ${countWords(sampleText)}`);

module.exports = { countWords };
