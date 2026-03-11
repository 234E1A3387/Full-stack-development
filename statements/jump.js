console.log("BREAK STATEMENT ");

// Break example
for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        break;   // stops the loop
    }

    console.log("Number:", i);
}


console.log("\n CONTINUE STATEMENT ");

// Continue example
for (let j = 1; j <= 5; j++) {

    if (j === 3) {
        continue;   // skips 3
    }

    console.log("Number:", j);
}
