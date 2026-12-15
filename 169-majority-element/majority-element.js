/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    let candidate=0;
    let  count=0;

    for(let n of nums){
        if(count===0){
            candidate=n;
        }
        if(candidate===n){
            count++;
        }
        else{
            count--;
        }
    }
    return candidate
};