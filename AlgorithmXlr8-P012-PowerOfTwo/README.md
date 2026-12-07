<p align="center"><img src="https://algorithmxlr8.io/logo-mark.png" width="56" alt="AlgorithmXlr8.io logo" /></p>
<h3 align="center">AlgorithmXlr8.io</h3>
<p align="center"><sub>Solved and synced automatically from <a href="https://algorithmxlr8.io">AlgorithmXlr8.io</a></sub></p>

---

# Power of Two

**Difficulty:** `Easy`

## Problem

Given an integer n, return true if it is a power of two. Otherwise, return false.

An integer n is a power of two if there exists an integer x such that n == 2^x.

Some cases to keep in mind:
- 1 is a power of two, because 2^0 = 1.
- 0 and every negative number are never powers of two, because 2^x is always positive, and for negative x it is a fraction such as 1/2, not an integer.
- In binary, a positive power of two has exactly one bit set, so a number like 6 (binary 110) or 3 (binary 11) is not a power of two.

Follow up: Could you solve it without loops or recursion?

Input format: a single line containing the integer n.

Output format: print true if n is a power of two, otherwise print false (lowercase).

## Examples

### Example 1

**Input**
```
n = 1
```
**Output**
```
true
```

**Explanation:** 2^0 = 1, so 1 is a power of two.

### Example 2

**Input**
```
n = 16
```
**Output**
```
true
```

**Explanation:** 2^4 = 16, so 16 is a power of two.

### Example 3

**Input**
```
n = 3
```
**Output**
```
false
```

**Explanation:** 2^1 = 2 and 2^2 = 4, and no integer power of two lies between them, so 3 is not a power of two.

---

Solved on [AlgorithmXlr8.io](https://algorithmxlr8.io/solve-dsa/power-of-two).