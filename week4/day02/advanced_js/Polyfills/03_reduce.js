const arr=[1,2,3,4,5,6,7,8,9];

Array.prototype.myreduce=function(userFn,initialvalue){
    let startindex=0;
    let accumulator;
    if(!initialvalue){
        accumulator=this[0];
        startindex=1;
    } else{
        accumulator=initialvalue
    }
    
    for(let i=startindex;i<this.length;i++){
        accumulator= userFn(accumulator,this[i]);
    }
    return accumulator;
}

let sum=arr.myreduce((accumulator,currentvalue)=>{
   return accumulator+currentvalue
});  

console.log(sum);

