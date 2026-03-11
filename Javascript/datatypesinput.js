const prompt=require('prompt-sync')({sigint:true})
    let name = prompt("Enter your name:");
    let age = prompt("Enter your age:");
    let marks = prompt("Enter your marks:");
    age = Number(age);
    marks = Number(marks);
    console.log("Name: " ,name );
    console.log("Age: " , age );
   console.log("Age Data Type: " ,typeof age );
    console.log("Marks: " , marks );
    console.log("Marks Data Type: " , typeof marks);
