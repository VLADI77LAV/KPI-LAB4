'use strict';

const sum = (numbers) => {
  let result = 0;
  let i = 0;

  if (numbers.length === 0) {
    return 0;
  }

  do {
    result += numbers[i];
    i++;
  } while (i < numbers.length);

  return result;
};

module.exports = { sum };