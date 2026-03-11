// Primitive Data Types
    let name = "Krishna";          
    let age = 20;                 
    let price = 99.5;             
    let isStudent = true;         
    let emptyValue = null;       
    let notAssigned;              
    let bigNumber = 12345678901234567890n; 
    let uniqueId = Symbol("id");  

    // Non-Primitive Data Types
    let person = {               
        name: "Krishna",
        age: 20
    };

    let fruits = ["Apple", "Banana", "Mango"]; 

    function greet() {            
        return "Hello World";
    }
    console.log("String: " ,name );
    console.log("Number: " , age );
    console.log("Decimal Number: " , price );
    console.log("Boolean: " ,isStudent );
    console.log("Null: " ,emptyValue);
    console.log("Undefined: " , notAssigned);
    console.log("BigInt: " ,bigNumber );
    console.log("Object: " , JSON.stringify(person) );
    console.log("Array: " ,fruits);
    console.log("Function Output: " ,greet());
    
