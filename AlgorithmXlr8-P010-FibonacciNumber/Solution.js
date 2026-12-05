const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const n = parseInt(data[0]);

// Write your solution here.
// Print F(n).

let arr = [];
arr[0] = 0;
arr[1] = 1;

for (let i = 2; i <= n; i++) {
    arr[i] = arr[i - 1] + arr[i - 2];
}

console.log(arr[n]);