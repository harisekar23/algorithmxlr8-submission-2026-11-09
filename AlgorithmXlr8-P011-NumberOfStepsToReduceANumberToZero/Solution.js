const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const num = parseInt(data[0]);

// Write your solution here.
// Print the number of steps to reduce num to zero.

let count = 0;
let n = num;
while (n > 0) {
    if (n % 2 === 0)
        n /= 2;
    else
        n -= 1;
    count++;
}

console.log(count);