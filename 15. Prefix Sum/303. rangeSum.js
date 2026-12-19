function NumArray(nums) {
  this.prefix = [];
  let sum = 0;

  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
    this.prefix[i] = sum;
  }
}

NumArray.prototype.sumRange = function (left, right) {
  if (left === 0) {
    return this.prefix[right];
  }

  return this.prefix[right] - this.prefix[left - 1];
};
