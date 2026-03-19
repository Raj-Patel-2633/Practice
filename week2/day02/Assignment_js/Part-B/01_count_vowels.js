function count_vowels(str){
    str.toLowerCase();
    const vowels='aeiou';
    let count=0;
    for(let i=0;i<str.length;i++){
        if(vowels.includes(str[i])) count++;
        // Here we can even use multiple or operators
        // For thats simplicity we convert the string to anyone of the lowercase or uppercase 
        // if(str[i]==='a' || str[i]==='e' || str[i]==='i' || str[i]==='o' || str[i]==='u') count++;
    }
    return count;
}

let str="Javascript"
let vowel_count_in_string=count_vowels(str)
console.log(`There are total ${vowel_count_in_string} vowels in string ${str}`);


str="Education"
vowel_count_in_string=count_vowels(str)
console.log(`There are total ${vowel_count_in_string} vowels in string ${str}`);