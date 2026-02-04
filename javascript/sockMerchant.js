/**
 * Sock Merchant - Count pairs of socks with matching colors
 *
 * Given an array of integers representing sock colors, determine
 * how many pairs of socks with matching colors there are.
 *
 * @param {number} n - The number of socks in the pile
 * @param {number[]} ar - The colors of each sock
 * @returns {number} - The number of pairs
 */
function sockMerchant(n, ar) {
  // Count frequency of each color using a Map
  const colorCount = new Map();

  for (const color of ar) {
    colorCount.set(color, (colorCount.get(color) || 0) + 1);
  }

  // Calculate pairs: each pair requires 2 socks of the same color
  let pairs = 0;
  for (const count of colorCount.values()) {
    pairs += Math.floor(count / 2);
  }

  return pairs;
}

// Test cases
console.log("Test 1:", sockMerchant(9, [10, 20, 20, 10, 10, 30, 50, 10, 20])); // Expected: 3
console.log("Test 2:", sockMerchant(7, [1, 2, 1, 2, 1, 3, 2])); // Expected: 2
console.log("Test 3:", sockMerchant(10, [1, 1, 3, 1, 2, 1, 3, 3, 3, 3])); // Expected: 4

module.exports = { sockMerchant };
