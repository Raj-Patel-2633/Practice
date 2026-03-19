function longest_substring_wo_repeating_chars(str){
    str.toLowerCase();
    let n=str.length;
    let ans="";
    let maxlen=0;
    let cnt=0;
    for(let i=0;i<n;i++){
        for(let j=i;j<n;j++){
            if(ans.includes(str[j])){
                maxlen=Math.max(cnt,maxlen);
                ans="";
                cnt=0;
            }else{
                cnt++;
                ans+=str[j];
            }
        }
    }
    maxlen=Math.max(maxlen,cnt);
    return maxlen;
}

let longest_length_of_substr=longest_substring_wo_repeating_chars("abcdef");
console.log(`Length of longest substring for abcdef without any repeating characters is ${longest_length_of_substr}`)
