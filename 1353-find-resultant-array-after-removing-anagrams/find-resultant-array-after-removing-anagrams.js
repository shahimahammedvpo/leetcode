/**
 * @param {string[]} words
 * @return {string[]}
 */
var removeAnagrams = function(words) {
    let result=[]

    for(let ch of words){
        let current=ch.split("").sort().join("")

        if(result.length===0){
            result.push(ch);

        }
        else{
            let previous=result[result.length-1]
            .split("")
            .sort()
            .join("");

            if(current!==previous){
                result.push(ch);
            }

        }
    }
    return result
};