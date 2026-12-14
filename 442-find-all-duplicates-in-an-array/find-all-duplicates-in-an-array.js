/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function(nums) {
   let seen=new Set();
   let result=[];

   for(let n of nums){
    if(seen.has(n)){
        result.push(n);
    }
    else{
        seen.add(n);
    }
   }
   return result
};