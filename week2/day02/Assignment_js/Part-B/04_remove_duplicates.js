const arr=[1,2,2,3,4,4]
const after_removing_duplicates=new Set(arr);

let new_arr=[];

// for(let i=0;i<after_removing_duplicates.size;i++){
//     // new_arr.push(after_removing_duplicates[i]);
//     // Here this would answer as undefined because we cannot directly because set does not support index based accessing.
    
// }

// So we need to use spread operator here
new_arr=[...after_removing_duplicates];
console.log(new_arr)