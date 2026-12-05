<p align="center"><img src="https://algorithmxlr8.io/logo-mark.png" width="56" alt="AlgorithmXlr8.io logo" /></p>
<h3 align="center">AlgorithmXlr8.io</h3>
<p align="center"><sub>Solved and synced automatically from <a href="https://algorithmxlr8.io">AlgorithmXlr8.io</a></sub></p>

---

# Number of Steps to Reduce a Number to Zero

**Difficulty:** `Easy`

## Problem

Given an integer num, return the number of steps to reduce it to zero.

In one step, if the current number is even, you have to divide it by 2, otherwise, you have to subtract 1 from it. Keep applying steps until the number becomes 0 and count how many steps were applied.

If num is already 0, no step is needed and the answer is 0. Dividing by 2 is only allowed when the number is even, so an odd number always loses 1 first. For example, 3 becomes 2 after one step, then 1, then 0, which takes 3 steps.

Input format: A single line containing the integer num.

Output format: Print a single integer, the number of steps needed to reduce num to zero.

## Examples

### Example 1

**Input**
```
num = 14
```
**Output**
```
6
```

**Explanation:** Step 1) 14 is even; divide by 2 and obtain 7. Step 2) 7 is odd; subtract 1 and obtain 6. Step 3) 6 is even; divide by 2 and obtain 3. Step 4) 3 is odd; subtract 1 and obtain 2. Step 5) 2 is even; divide by 2 and obtain 1. Step 6) 1 is odd; subtract 1 and obtain 0.

### Example 2

**Input**
```
num = 8
```
**Output**
```
4
```

**Explanation:** Step 1) 8 is even; divide by 2 and obtain 4. Step 2) 4 is even; divide by 2 and obtain 2. Step 3) 2 is even; divide by 2 and obtain 1. Step 4) 1 is odd; subtract 1 and obtain 0.

### Example 3

**Input**
```
num = 123
```
**Output**
```
12
```

**Explanation:** 123 -> 122 -> 61 -> 60 -> 30 -> 15 -> 14 -> 7 -> 6 -> 3 -> 2 -> 1 -> 0, which is 12 steps.

---

Solved on [AlgorithmXlr8.io](https://algorithmxlr8.io/solve-dsa/number-of-steps-to-reduce-a-number-to-zero).