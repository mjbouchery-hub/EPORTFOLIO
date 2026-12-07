# JavaScript Interview Preparation — Frontend Simplified

## Project Overview

This project contains 10 JavaScript coding challenges completed as part of the **Frontend Simplified** software development curriculum.

The exercises focus on JavaScript fundamentals, problem-solving, data manipulation, algorithms, and writing functions that produce predictable results.

Each challenge includes automated tests using **Jest** to verify the solution against different inputs and expected outputs.

## Technologies Used

- **JavaScript (ES6+)** — Coding challenges and algorithms
- **Node.js** — JavaScript execution environment
- **Jest** — Automated testing and validation
- **VS Code** — Development and debugging

## Completed Coding Challenges

| Challenge | Concepts Practiced |
|---|---|
| Reverse String | Loops, strings, concatenation |
| Palindrome | String manipulation, strict equality |
| Reverse Integer | Type conversion, `parseInt()`, `Math.sign()` |
| Max Character | Objects, character frequency, loops |
| Anagrams | String normalization, sorting, comparison |
| Array Chunk | Arrays, `slice()`, `push()`, loop increments |
| Capitalize | String methods, loops, array manipulation |
| Stringify ID | `map()`, `Set`, spread operator, `join()` |
| Steps | Loops, string repetition, pattern generation |
| Pyramid | Loops, arithmetic, string repetition |

## Testing Results

All 10 coding challenges were completed and individually tested using Jest.

**Results:**
- 10 of 10 challenges completed
- 33 individual tests passed
- No failures in the final individual challenge test runs

A complete combined test-suite run is not included in these recorded results.

## Installation

Clone the repository and navigate to the Interview-Prep directory.

Install the project dependencies:

```bash
npm install
```

Jest is included in the project dependencies and can be run using `npx`, so a global Jest installation is not required.

## Running Tests

To run an individual challenge:

```bash
npx jest questions/reverseString/index.test.js --runInBand
```

To test the Palindrome challenge:

```bash
npx jest questions/palindrome/index.test.js --runInBand
```

To run all tests in the `questions` directory:

```bash
npx jest questions --runInBand
```

Jest also supports watch mode to automatically rerun tests during development.

## My Approach

I focused on understanding the logic behind each problem rather than simply memorizing solutions.

My process included:

1. Understanding the expected inputs and outputs.
2. Breaking down the problem into smaller steps.
3. Writing a solution using familiar JavaScript concepts.
4. Testing the solution with Jest.
5. Reviewing alternative approaches and understanding their tradeoffs.
6. Practicing how to explain the solution in a technical interview.

Where possible, I prioritized solutions that were easy to understand, maintain, and explain.

## Skills Developed

These challenges helped reinforce my understanding of JavaScript fundamentals, including loops, conditionals, array methods, string manipulation, objects, functions, and algorithmic problem-solving.

They also provided practice reading test failures, identifying mistakes, and verifying corrections.

## Project Structure

```text
Interview-Prep/
├── questions/
│   ├── reverseString/
│   ├── palindrome/
│   ├── reverseInteger/
│   ├── maxChar/
│   ├── anagrams/
│   ├── arrayChunk/
│   ├── capitalize/
│   ├── stringifyId/
│   ├── steps/
│   └── pyramid/
├── package.json
├── package-lock.json
└── README.md
```

Each challenge directory contains its implementation and corresponding Jest test file.

## Credits

**Frontend Simplified** — Original coding challenges, starter files, and automated tests.

**My contribution** — Completed the challenge implementations, tested the solutions, reviewed alternative approaches, and practiced explaining the algorithms in interview-ready language.

This project is intended to document my JavaScript learning and technical interview preparation.