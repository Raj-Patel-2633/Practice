const arr=[10,40,30,20];

let n=arr.length;
let largest=arr[0];
let second_largest=-1;
// Here we assume that there are only positives in the array

for(let i=0;i<n;i++){
    if(arr[i]>largest){
        second_largest=largest;
        largest=arr[i];
    } else if(arr[i]<largest && arr[i]>second_largest){
        second_largest=arr[i];
    }
}
console.log(`Second largest in array ${arr} is ${second_largest}`);