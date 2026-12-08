/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortedSquares = function(nums) {
    let result=nums.map((num)=>num*num);
    result.sort((a,b)=>a-b);
    return result;
};