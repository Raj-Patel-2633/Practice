const arr=[1,2,3,4]
console.log(`Originally array is ${arr}`);

// To reverse an array without creating new array we need to iterate to half the array and reverse its corresponding componets from back with the front 
let n=arr.length;
for(let i=0;i<=(n/2);i++){
    let temp=arr[i];
    arr[i]=arr[n-i-1];
    arr[n-i-1]=temp;
}
console.log(`After reversing the array ${arr}`);