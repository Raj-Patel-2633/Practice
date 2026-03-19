let count=0;

let interval=setInterval(function(){
    count++;
    console.log(count);
    if(count==5){
        clearInterval(interval);
        console.log("Finally the clock has stopped");
    }
},2000);