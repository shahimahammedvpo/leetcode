/**
 * @param {string} s
 * @return {number}
 */
var maximumLengthSubstring = function(s) {
    let c={}
    let left=0
    let max=0

    for(let r=0;r<s.length;r++){
        let char=s[r];
        c[char]=(c[char] || 0)+1

        while(c[char]>2){
            c[s[left]]--;
            left++;
        }

        max=Math.max(max,r-left+1);

    }
    return max
};