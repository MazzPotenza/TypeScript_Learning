function printMessage() {
    console.log("Hello, this is Task 3!");
}
printMessage();
// function with parameter
function sum(num1, num2) {
    console.log(num1 + num2);
}
sum(10, 20);
// function with optional parameter
function sumOfThree(num1, num2, num3) {
    console.log(num1 + num2 + (num3 || 0));
}
sumOfThree(10, 20, 30);
// function with default parameter
function sumOfThreeDefault(num1, num2, num3) {
    if (num3 === void 0) { num3 = 10; }
    console.log(num1 + num2 + num3);
}
sumOfThreeDefault(10, 20, 40);
// function with return type
function muliply(num1, num2) {
    return num1 * num2;
}
console.log(muliply(5, 5));
// arrow function
var sayHello = function () {
    return "hello";
};
console.log(sayHello());
// arrow function with params
var sayHelloMsg = function (name) {
    return "hello ".concat(name);
};
console.log(sayHelloMsg("ABCD"));
