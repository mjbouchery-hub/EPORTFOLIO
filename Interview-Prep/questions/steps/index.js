/** Print out steps based on a given positive integer N.
 * For each line, print out the character '#' to demonstrate 
 * a step and make sure to use spaces to fill in the line.
 *
 * @example
 * steps(2)
 *  '# '
 *  '##'
 * steps(3)
 *  '#  '
 *  '## '
 *  '###'
 * steps(4)
 *  '#   '
 *  '##  '
 *  '### '
 *  '####'
 */

function steps(n) {
  for (let row = 1; row <= n; row++) {
    const hashes = '#'.repeat(row);
    const spaces = ' '.repeat(n - row);
    console.log(hashes + spaces);
  }
}

module.exports = steps;
