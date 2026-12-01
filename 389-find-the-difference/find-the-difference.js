/**
 * @param {string} s
 * @param {string} t
 * @return {character}
 */
var findTheDifference = function(s, t) {
    let count={};

    for(let i=0;i<s.length;i++){
        count[s[i]]=(count[s[i]]||0)+1;
    }

    for(let i=0;i<t.length;i++){
        if(!count[t[i]]){
            return t[i];
        }

        count[t[i]]--;
    }    
};