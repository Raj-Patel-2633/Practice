function applyoperations(a,b,operation){
    return operation(a,b);
}

const result=applyoperations(5,4,(x,y)=> x/y);

console.log(result);