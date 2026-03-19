function check_palindrome(str){
    str.toLowerCase();
    let n=str.length;
    for(let i=0;i<=(n/2);i++){
        if(str[i]!=str[n-i-1]) return false;
    }
    return true; 
}

let str="madam";
let is_palindrome=check_palindrome(str)
console.log(`String ${str} is ${is_palindrome} for Palindrome String`);

str="hello";
is_palindrome=check_palindrome(str)
console.log(`String ${str} is ${is_palindrome} for Palindrome String`);