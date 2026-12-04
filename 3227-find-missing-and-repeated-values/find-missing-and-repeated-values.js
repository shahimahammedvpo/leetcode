/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var findMissingAndRepeatedValues = function(grid) {
    let n=grid.length;
    let freq=new Array(n*n+1).fill(0);

    for(let i=0;i<n;i++){
        for(let j=0;j<n;j++){
            freq[grid[i][j]]++;
        }
    }

    let repeated=0;
    let missing=0;

    for(let i=1;i<=n*n;i++){
        if(freq[i]===2){
            repeated=i;
        }
        else if(freq[i]===0){
            missing=i
        }
    }
    return [repeated,missing]
};