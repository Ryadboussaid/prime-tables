# Prime Number Multiplication Table

A command-line application built with JavaScript and Node.js that generates a multiplication table using the first N prime numbers.

## Requirements

- Node.js
- npm

## How to Run

1. Clone the repository:

   ```bash
   git clone https://github.com/Ryadboussaid/prime-tables.git
   ```

2. Navigate to the project folder:

   ```bash
   cd prime-tables
   ```

3. Run the application:

   ```bash
   npm start
   ```

4. Enter a positive whole number when prompted.

## Run Tests

Run the automated tests with:

```bash
npm test
```

The project uses Node.js's built-in test runner and assertion library.

## Implementation

- Prime numbers are generated using the Sieve of Eratosthenes algorithm.
- The multiplication table is generated using nested loops.
- Input validation ensures that N is a positive whole number.
- The application is organised into separate modules for prime generation and multiplication table creation.

## What I Am Pleased With

I am pleased that I built the application using separate modules, making the code easier to understand, test, and maintain. I also implemented the Sieve of Eratosthenes to generate prime numbers efficiently and added automated tests for the main functionality and input validation.

## What I Would Improve With More Time

- Improve the table formatting for larger inputs.
- Add performance benchmarks for larger values of N.
- Explore a segmented sieve for generating much larger sets of prime numbers.
- Add more edge-case tests.