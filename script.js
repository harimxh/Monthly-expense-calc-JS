let expenses=[
    {name:"Breakfast",category:"Food",amount:100},
    {name:"Bus",category:"Travel",amount:50},
    {name:"Lunch",category:"Food",amount:150},
    {name:"Notebook",category:"Education",amount:200},
    {name:"Shirt",category:"Shopping",amount:500}
];
expenses=[
    ...expenses,
    {name:"Dinner",category:"Food",amount:100}
];
let total=expenses.reduce((sum, expense)=>{
    return sum + expense.amount;
},0);
console.log("Monthly Total: ₹ "+total);
let summary = expenses.reduce((result,expense)=>{
    let{category,amount}=expense;
    result["food"] =(result[category]||0)+amount;
    return result;
},{});
console.log("\nCategory Summary:");
for(let[category,amount]of Object.entries(summary)){
    console.log(`${category}:₹${amount}`);
}
console.log("\nAll Expenses:");
for(let{name,category,amount} of expenses){
    console.log(`${name}-${category}-₹${amount}`);
}