const arr=[1,2,3,4,5,6,7,8,9];

Array.prototype.myfilter=function(userFn){
    const new_arr=[];
    for(let i=0;i<this.length;i++){
        let temp=userFn(this[i]); //This would just give true or false;
        if(temp){
            new_arr.push(this[i]);
        }
    }
    return new_arr;
}

const even_arr=arr.myfilter((e)=>e%2==0)
console.log(even_arr)