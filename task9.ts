function loopFunction() : never {
    while(true){
        console.log("Loop");
    }
}

function errorFunction() : never {
    throw new Error("Data not found Error.")
}

// literal type
// type Role = "admin" | "user" | "guest";

// type guards
let myData: number|string|boolean = "Name"

myData=25
if(typeof myData == "string"){
    console.log("Data is string typed");
} else if (typeof myData == "number") {
    console.log("Data is number typed");
} else {
    console.log("Data is boolean typed");
}