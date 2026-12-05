const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const a = data[0];
const b = data[1];

// Write your solution here.
// Print the binary sum of a and b as a binary string.

let i = a.length - 1;
let j = b.length - 1;
let carry = 0;
let result = [];

while(i >= 0 || j >= 0 || carry) {
    let total = carry;

    if(i >= 0) {
        total += Number(a[i--]);
    }

    if(j >= 0) {
        total += Number(b[j--]);
    }

    result.push(total % 2);
    carry = Math.floor(total / 2);
}

console.log(result.reverse().join(''));