const readline = require('node:readline');

const { generatePrimes } = require('./src/primeGenerator');
const { createMultiplicationTable } = require('./src/multiplicationTable');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter the number of prime numbers: ', (answer) => {
  const count = Number(answer);

  if (!Number.isInteger(count) || count < 1) {
    console.log('Please enter a whole number greater than or equal to 1.');
    rl.close();
    return;
  }

  const primes = generatePrimes(count);
  const table = createMultiplicationTable(primes);

  console.log('\nMultiplication Table of Prime Numbers\n');
  console.log(['*', ...primes].join('\t'));

  for (let i = 0; i < primes.length; i++) {
    console.log([primes[i], ...table[i]].join('\t'));
  }

  rl.close();
});