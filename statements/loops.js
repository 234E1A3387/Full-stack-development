console.log(" FOR LOOP ");

// For loop
for (let i = 1; i <= 3; i++) {
    console.log("For:", i);
}


console.log("\n WHILE LOOP ");

// While loop
let j = 1;
while (j <= 3) {
    console.log("While:", j);
    j++;
}


console.log("\n DO-WHILE LOOP ");

// Do-while loop
let k = 1;
do {
    console.log("Do-While:", k);
    k++;
} while (k <= 3);


console.log("\n NESTED WHILE LOOP ");

// Nested while
let a = 1;
while (a <= 2) {

    let b = 1;
    while (b <= 2) {
        console.log("a =", a, "b =", b);
        b++;
    }

    a++;
}


console.log("\n NESTED FOR LOOP ");

// Nested for
for (let x = 1; x <= 2; x++) {

    for (let y = 1; y <= 2; y++) {
        console.log("x =", x, "y =", y);
    }

}
