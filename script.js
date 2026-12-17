function threeSum(arr, target) {
  arr.sort((a, b) => a - b);

  let bestSum = arr[0] + arr[1] + arr[2];

  for (let i = 0; i < arr.length - 2; i++) {
    let lo = i + 1;
    let hi = arr.length - 1;

    while (lo < hi) {
      const sum = arr[i] + arr[lo] + arr[hi];

      if (Math.abs(sum - target) < Math.abs(bestSum - target)) {
        bestSum = sum;
      }

      if (sum === target) {
        return sum;
      } else if (sum < target) {
        lo++;
      } else {
        hi--;
      }
    }
  }

  return bestSum;
}

module.exports = threeSum;