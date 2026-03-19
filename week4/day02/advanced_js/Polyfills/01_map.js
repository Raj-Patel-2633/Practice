const arr=[1,2,3,4,5,6,7,8,9];
Array.prototype.mymap=function(userFn){
    const new_arr=[];
    for(let i=0;i<this.length;i++){
       new_arr.push(userFn(this[i]));
    }
    return new_arr;
}

const new_arr=arr.mymap((e)=> e*3);
console.log(`Array using my map is ${new_arr}`);

