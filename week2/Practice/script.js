const arr=[
    {name:"Mobile", category:"Electronics"},
    {name:"Laptop", category:"Electronics"},
    {name:"Makeup", category:"Cosmetics"},
    {name:"Bottle", category:"Essentials"}, 
    {name:"Charger", category:"Electronics"},
    {name:"Shoes", category:"Sports"},
]

// new_arr=[...new Set(arr.map((item)=>item.category))]
const unique_categories=arr.reduce((accumulator,currvalue)=>{
    if(!accumulator.includes(currvalue.category)){
        accumulator.push(currvalue.category);
    }
    return accumulator
},[])
console.log(unique_categories)





const eraser=arr.reduce((accumulator,currvalue)=>{
    if(!accumulator.includes(currvalue.category)){
        accumulator.push(currvalue.category)
    }
    return accumulator
},[])