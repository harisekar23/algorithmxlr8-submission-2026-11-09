const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const num = parseInt(data[0]);

// Write your solution here.
// Print the single-digit result of repeatedly summing num's digits.

var addDigits = (num) => {
    return console.log(num === 0 ? 0 : 1 + (num - 1) % 9);
};

addDigits(num);