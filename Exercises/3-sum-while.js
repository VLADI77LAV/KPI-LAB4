'use strict';

const sum = (numbers) => {
  let result = 0;
  let i = 0;

  while (i < numbers.length) {
    result += numbers[i];
    i++;
  }

  return result;
};

module.exports = { sum };