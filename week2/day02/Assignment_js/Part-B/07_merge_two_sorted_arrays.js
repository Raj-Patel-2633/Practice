const arr1=[1,4,7];
const arr2=[2,3,6];

const len1=arr1.length;
const len2=arr2.length;
const newarr=[];

const n=Math.min(len1,len2);
let ptr1=0;
let ptr2=0; 
while(ptr1<n && ptr2<n){
    if(arr1[ptr1]<arr2[ptr2]){
        newarr.push(arr1[ptr1]);
        ptr1++;
    } else{
        newarr.push(arr2[ptr2]);
        ptr2++;
    }
}

while(ptr1<len1){
    newarr.push(arr1[ptr1]);
    ptr1++;
}

while(ptr2<len2){
    newarr.push(arr2[ptr2]);
    ptr2++;
}
console.log(`After merging ${arr1} and ${arr2} is ${newarr}`);