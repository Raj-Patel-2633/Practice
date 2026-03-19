function longest_common_prefix(arr){
    arr.sort();
    const n=arr.length;
    const min_size=Math.min(arr[0].length,arr[n-1].length);
    let iterator=0;
    while(iterator<min_size){
        if(arr[0][iterator]!=arr[n-1][iterator]){
            break;
        } else if(arr[0][iterator]===arr[n-1][iterator]){
            iterator++;
        } 
    }
    // if(iterator===0)return "";
    // Even if we do not check this condition then it is okay because susbtr takes two values (start,end) and does not include end anyways so
    return arr[0].substr(0,iterator);
}

let ans=longest_common_prefix([
    "interview",
    "internal",
    "internet"
])
console.log(ans);