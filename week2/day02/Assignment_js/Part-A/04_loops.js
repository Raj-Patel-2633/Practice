// Print all the numbers between 1 to 20
function print_num(start,end){
    console.log(`Printing numbers from ${start} to ${end}`);
    for(let i=start;i<=end;i++){
        console.log(i);
    }
}
print_num(1,20);

// Print all the even numbers between 1 to 20
function print_even_numbers(start,end){
    console.log(`Printing all the even numbers between ${start} and ${end}`);
    for(let i=start;i<=end;i++){
        if(i%2==0){
            console.log(i);
        }
    }
}

print_even_numbers(1,20);

// Print numbers in reverse order
function reverse_order(start,end){
    console.log(`Printing ${start} to ${end} in reverse order`);
    for(let i=end;i>=start;i--){
        console.log(i);
    }
}

reverse_order(1,10);
