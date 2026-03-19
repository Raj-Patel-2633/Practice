function createcounter(){
    let count=0;
    return function(){
        count++;
        return count;
    }
}
 
const counter1=createcounter();
console.log(counter1())
console.log(counter1())
console.log(counter1())
console.log(counter1())

// console.log(window)
let temp="2";
let convertednumber=Number(temp);
let convertednumber2=+temp;
let convertednumber3=parseInt(temp);
console.log(convertednumber);
console.log(convertednumber2);
console.log(convertednumber3);