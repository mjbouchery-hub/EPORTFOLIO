/** Print out steps for a pyramid based on a given positive integer N.
 * For each line, print out the character '#' to demonstrate a step 
 * and make sure to use spaces to fill in the line.
 *
 * @example
 * pyramid(2) -> 3
 *  ' # '
 *  '###'
 * pyramid(3) -> 5
 *  '  #  '
 *  ' ### '
 *  '#####'
 * pyramid(4) -> 7
 *  '   #   '
 *  '  ###  '
 *  ' ##### '
 *  '#######'
 */

const pyramid = (n) => {
  for (let row = 0; row < n; row++) {
    const spaces = ' '.repeat(n - 1 - row);
    const hashes = '#'.repeat(2 * row + 1);
    
    console.log(spaces + hashes + spaces);
  }
};

module.exports = pyramid;