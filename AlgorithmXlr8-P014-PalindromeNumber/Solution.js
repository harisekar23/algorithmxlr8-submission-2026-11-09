const data = require('fs').readFileSync(0, 'utf-8').trim().split('\n');
const x = parseInt(data[0]);

// Write your solution here.
// Print "true" if x is a palindrome, otherwise print "false".

var reverseNum = (x) => {
    let rev = 0;
    while (x > 0) {
        rev = rev * 10 + Math.floor(x % 10);
        x = Math.floor(x / 10)
    }

    return rev;
};

var isPalindrome = (x) => {
    if(x < 0) {
        return false;
    }
    
    return (x === reverseNum(x));
};

console.log(isPalindrome(x));