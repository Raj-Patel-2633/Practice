const products = [
  {
    p_id: 1,
    p_name: "Iphone",
    p_price: 100000,
    p_instock: true,
  },
  {
    p_id: 2,
    p_name: "Macbook",
    p_price: 150000,
    p_instock: false,
  },
  {
    p_id: 3,
    p_name: "Airpods",
    p_price: 30000,
    p_instock: true,
  },
  {
    p_id: 4,
    p_name: "Ipad",
    p_price: 50000,
    p_instock: true,
  },
];

// To add a product in the existing array
// We can do that using three methods
// 1- push(): adds the new element to the last of the array
// 2- unshift(): adds the new element at the start of the array and shifts all the elements to one right
// 3- splice(index,deletecount,item): here in splice, we need to keep the second parameter(deletecount) as 0 which is to delete the element. So it means nothing is to be deleted , so it will include the third parameter which is the item at the given index and shift all the existing values to right by one index.

// Using push()

products.push({
  p_id: 5,
  p_name: "HP-Pavillion-15",
  p_price: 70000,
  p_instock: false,
});
console.log(`After adding an element through push, the array will be`);

products.forEach((e) => {
  console.log(e);
});

// Using unshift()

products.unshift({
  p_id: 6,
  p_name: "Google Pixel-5",
  p_price: 80000,
  p_instock: true,
});
console.log(`After adding an element through shift, the array will be`);

products.forEach((e) => {
  console.log(e);
});

// Using splice(index,deletecount,item)

products.splice(4, 0, {
  p_id: 7,
  p_name: "Boat-Airdopes-141",
  p_price: 1000,
  p_instock: false,
});
console.log(`After adding an element through splice, the array will be`);

products.forEach((e) => {
  console.log(e);
});

// To remove an element from the array
// We can do that using three methods
// 1- pop(): removes the last element to the last of the array. We can even store the removed element into the variable
// 2- shift(): removes the first element at the start of the array and shifts all the elements to one left
// 3- slice(start,end): removes all the elements from the first parameter till one less than end. Why one less than end? Because end is not included in slice. Also end is not compulsory.If only start is mentioned than only the element at start index is deleted. After deleting all the elements are shifted left.

// Using pop()

products.pop();
console.log(`After popping the last element from the array, the array is`);
products.forEach((e) => {
  console.log(e);
});

// // Using shift()
products.shift();
console.log(
  `After removing the first element from the array using shift, the array is`,
);
products.forEach((e) => {
  console.log(e);
});

//Using slice()
products.slice(2, 4);
// This would delete the 2nd and 3rd element from the array because, 4 is not inclusive
console.log(
  `After removing the second and third element from the array using slice, the array is`,
);
products.forEach((e) => {
  console.log(e);
});

// Updating the price of a product
// Here we decide to update the price of a product at first index and set it to zero. So we navigate the first prdouct through array indexing and then access its price property using .operator to it.

products[0].p_price = 0;
console.log(
  `After updating the price of first product, the overall first product will be`,
);
console.log(products[0]);

// TO print all the product names.
// We can simply use a forEach loop and access the product name property from it using dot operator
products.forEach((e) => {
  console.log(e.p_name);
});


// To filter and display only the products that are in stock
const in_stock_products = products.filter((item)=> {
   return item.p_instock===true;
});

console.log(`The elements which are in stock are:`)
in_stock_products.forEach((item)=>{
    console.log(item.p_name)
})