/**
 * @param {number[]} nums
 * @return {number[]}
 */
var numberOfPairs = function(nums) {
    let count={};
    let pairs=0;
    let leftovers=0;

    for(let n of nums){
        count[n]=(count[n]||0)+1;
    }
    for(let n in count){
        pairs+=Math.floor(count[n]/2);
        leftovers+=count[n]%2;

    }
    return [pairs,leftovers]

};