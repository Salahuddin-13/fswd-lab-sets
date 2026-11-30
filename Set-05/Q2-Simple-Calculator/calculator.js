// Simple Calculator in JavaScript (add, subtract, multiply, divide)

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    return 'Error: Division by zero is not allowed';
  }
  return a / b;
}

function calculate(operator, num1, num2) {
  switch (operator) {
    case '+':
      return add(num1, num2);
    case '-':
      return subtract(num1, num2);
    case '*':
      return multiply(num1, num2);
    case '/':
      return divide(num1, num2);
    default:
      return 'Error: Invalid operator';
  }
}

// Sample demonstration
console.log('10 + 5 =', calculate('+', 10, 5));
console.log('10 - 5 =', calculate('-', 10, 5));
console.log('10 * 5 =', calculate('*', 10, 5));
console.log('10 / 5 =', calculate('/', 10, 5));
console.log('10 / 0 =', calculate('/', 10, 0));

module.exports = { add, subtract, multiply, divide, calculate };
