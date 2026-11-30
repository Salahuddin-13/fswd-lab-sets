// JavaScript function to check if a string is a palindrome

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  const reversed = cleaned.split('').reverse().join('');
  return cleaned === reversed;
}

const samples = ['Racecar', 'Madam', 'Hello World', 'A man, a plan, a canal: Panama'];
samples.forEach((word) => {
  console.log(`"${word}" -> ${isPalindrome(word) ? 'Palindrome' : 'Not a Palindrome'}`);
});

module.exports = { isPalindrome };
