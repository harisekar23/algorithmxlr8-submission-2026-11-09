const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const n = parseInt(data[0], 10);

// Write your solution here.
// Print "true" if n is a power of two, otherwise print "false".

// let num = n;

// if(num < 1) {
//     return console.log(false);
// }

// while(num > 1) {
//     if(num % 2 === 0) {
//         num /= 2;
//         continue;
//     }
    
//     return console.log(false);
// }
// console.log(true);

console.log((n > 0) && (n & (n - 1)) === 0);