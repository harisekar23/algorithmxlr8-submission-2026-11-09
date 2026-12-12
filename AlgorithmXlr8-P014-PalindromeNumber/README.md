<p align="center"><img src="https://algorithmxlr8.io/logo-mark.png" width="56" alt="AlgorithmXlr8.io logo" /></p>
<h3 align="center">AlgorithmXlr8.io</h3>
<p align="center"><sub>Solved and synced automatically from <a href="https://algorithmxlr8.io">AlgorithmXlr8.io</a></sub></p>

---

# Palindrome Number

**Difficulty:** `Easy`

## Problem

Given an integer x, return true if x is a palindrome, and false otherwise.

An integer is a palindrome when it reads the same forward and backward when written in decimal. For example, 121 is a palindrome while 123 is not.

- Negative numbers are never palindromes: -121 reads as 121- from right to left, which is not the same.
- A number that ends in 0 is a palindrome only when it is 0 itself, because its reverse would start with a 0.
- Every single-digit number, including 0, is a palindrome.

Follow up: Could you solve it without converting the integer to a string?

Input format: A single line containing the integer x.

Output format: Print true if x is a palindrome, otherwise print false.

## Examples

### Example 1

**Input**
```
x = 121
```
**Output**
```
true
```

**Explanation:** 121 reads as 121 from left to right and from right to left.

### Example 2

**Input**
```
x = -121
```
**Output**
```
false
```

**Explanation:** From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome.

### Example 3

**Input**
```
x = 10
```
**Output**
```
false
```

**Explanation:** Reads 01 from right to left. Therefore it is not a palindrome.

---

Solved on [AlgorithmXlr8.io](https://algorithmxlr8.io/solve-dsa/palindrome-number).