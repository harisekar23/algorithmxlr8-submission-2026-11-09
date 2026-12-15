const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const n = parseInt(data[0]);

// Write your solution here.
// Print "true" if n is a happy number, otherwise print "false".

// var isHappy = (n) => {
//     let sum = 0;
//     let arrList = new Set([n]);

//     while (n !== 1 && !arrList.has(n)) {
//         sum += (n % 10) ** 2;
//         n = Math.floor(n / 10);

//         if (sum === 1 && n === 0) {
//             return true;
//         }

//         if (n === 0) {
//             arrList.add(sum);
//             n = sum;
//             sum = 0;
//         }
//     }

//     return false;
// }

// console.log(isHappy(n));

var isHappy = function (n) {
    let arrList = new Set();

    while (n != 1 && !arrList.has(n)) {
        arrList.add(n);
        let sum = 0;

        while (n > 0) {
            sum += (n % 10) ** 2;
            n = Math.floor(n / 10);
        }

        n = sum
    }

    return n === 1;
};

console.log(isHappy(n));