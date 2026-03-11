console.log(" ARRAY PUSH & POP OPERATIONS ");

// Create an empty array
let items = [];

// PUSH operation (adding elements)
items.push("Coffee");
items.push("Tea");
items.push("Burger");

console.log("Array after push operations:");
console.log(items);

// POP operation (removing last element)
let removedItem = items.pop();

console.log("\nRemoved Item using pop():", removedItem);

console.log("\nArray after pop operation:");
console.log(items);
