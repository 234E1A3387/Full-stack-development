// Recursive function
function factorial(n) {
    if (n === 0) {
        return 1;   // Base condition
    }
    return n * factorial(n - 1); // Recursive call
}

// Function call
let result = factorial(5);
console.log("Factorial =", result);
