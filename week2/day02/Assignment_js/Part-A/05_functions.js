// Function Convert temperature from Celsius to Fahrenheit
function temp_in_Fahrenheit(temp_in_celsius){
    temp_in_F=(temp_in_celsius*(9/5))+32;
    console.log(`${temp_in_celsius} in Fahrenheit would be ${temp_in_F.toFixed(2)}`)
}
 
temp_in_Fahrenheit(26);

// Function to check whether a number is even or odd
function even_odd(num){
    if(num%2==0){
        console.log(`${num} is even`);
    } else{
        console.log(`${num} is odd`);
    }
}

even_odd(2);
even_odd(1);

// Function to Find and return the largest number among two numbers

function find_largest_of_two(num1,num2){
    if(num1>num2) return num1;
    return num2;
}

console.log(`Larger of 5 and 2 is ${find_largest_of_two(5,2)}`);