// Conditional Statements Program

const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Enter Student Marks: ", function(marks) {

    marks = parseInt(marks);

    // 1️Simple IF
    if (marks >= 35) {
        console.log("Student Passed the Exam.");
    }

    // 2️ IF - ELSE
    if (marks >= 35) {
        console.log("Result: PASS");
    } else {
        console.log("Result: FAIL");
    }

    // 3️ ELSE - IF
    if (marks >= 90) {
        console.log("Grade: A+");
    }
    else if (marks >= 75) {
        console.log("Grade: A");
    }
    else if (marks >= 60) {
        console.log("Grade: B");
    }
    else if (marks >= 50) {
        console.log("Grade: C");
    }
    else if (marks >= 35) {
        console.log("Grade: D");
    }
    else {
        console.log("Grade: F");
    }

    // 4️ Nested IF
    rl.question("Enter Attendance Percentage: ", function(attendance) {

        attendance = parseInt(attendance);

        if (marks >= 35) {
            if (attendance >= 75) {
                console.log("Eligible for Final Certificate.");
            } else {
                console.log("Not Eligible due to Low Attendance.");
            }
        } else {
            console.log("Not Eligible because Student Failed.");
        }

        rl.close();
    });

});
