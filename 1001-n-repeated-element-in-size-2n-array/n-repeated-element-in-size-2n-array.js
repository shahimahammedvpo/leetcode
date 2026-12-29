/**
 * @param {number[]} nums
 * @return {number}
 */
var repeatedNTimes = function(nums) {
    let seen=new Set();

    for(let n of nums){
        if(seen.has(n)){
            return n;
        }
        seen.add(n);
    }
};