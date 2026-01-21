function loopFunction() {
    while (true) {
        console.log("Loop");
    }
}
function errorFunction() {
    throw new Error("Data not found Error.");
}
// type guards
var myData = "Name";
myData = 25;
if (typeof myData == "string") {
    console.log("Data is string typed");
}
else if (typeof myData == "number") {
    console.log("Data is number typed");
}
else {
    console.log("Data is boolean typed");
}
