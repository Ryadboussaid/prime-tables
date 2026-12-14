
function sieveOfEratosthenes(limit) {
  const isPrime = new Array(limit + 1).fill(true);

  isPrime[0] = false;
  isPrime[1] = false;

  for (let number = 2; number <= Math.sqrt(limit); number++) {
    if (isPrime[number]) {
      for (
        let multiple = number * number;
        multiple <= limit;
        multiple += number
      ) {
        isPrime[multiple] = false;
      }
    }
  }

  const primes = [];

  for (let number = 2; number <= limit; number++) {
    if (isPrime[number]) {
      primes.push(number);
    }
  }

  return primes;
}

function generatePrimes(count) {
  if (!Number.isInteger(count) || count < 1) {
    throw new RangeError('Count must be a positive integer.');
  }

  let limit = 15;
  let primes = [];

  while (primes.length < count) {
    primes = sieveOfEratosthenes(limit);
    limit *= 2;
  }

  return primes.slice(0, count);
}

module.exports = {
  generatePrimes
};
