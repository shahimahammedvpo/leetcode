/**
 * @param {number[]} nums
 * @param {number} key
 * @return {number}
 */
var mostFrequent = function(nums, key) {
    let count={};
    let max=0;
    let result=0;
    for (let i = 0; i < nums.length - 1; i++) {
        if (nums[i] === key) {
            let target = nums[i + 1];

            count[target] = (count[target] || 0) + 1;

            if (count[target] > max) {
                max = count[target];
                result = target;
            }
        }
    }
    return result;
};