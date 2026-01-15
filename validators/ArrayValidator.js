class ArrayValidator {
  validate(nums) {
    if (!Array.isArray(nums)) {
      throw new Error("Input must be an array");
    }

    const n = nums.length;

    const numSet = new Set();

    nums.forEach(num => {
      if (typeof num !== "number" || isNaN(num) || !Number.isInteger(num)) {
        throw new Error("Array must contain only valid integers");
      }

      if (num < 0 || num > n) {
        throw new Error(`Number ${num} is out of valid range 0 to ${n}`);
      }

      if (numSet.has(num)) {
        throw new Error(`Duplicate number found: ${num}`);
      }

      numSet.add(num);
    });
  }
}

export default ArrayValidator;
