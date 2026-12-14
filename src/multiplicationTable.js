function createMultiplicationTable(primes) {
  const table = [];

  for (const rowPrime of primes) {
    const row = [];

    for (const columnPrime of primes) {
      row.push(rowPrime * columnPrime);
    }

    table.push(row);
  }

  return table;
}

module.exports = {
  createMultiplicationTable
};