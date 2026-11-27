'use strict';

const max = (matrix) => {
  let result = -Infinity;

  for (const row of matrix) {
    for (const number of row) {
      if (number > result) {
        result = number;
      }
    }
  }

  return result;
};

module.exports = { max };
