function printMessage() {
    console.log("Hello, this is Task 3!");
}
printMessage();

// function with parameter
function sum(num1: number, num2: number){
    console.log(num1+num2);
}
sum(10,20)

// function with optional parameter
function sumOfThree(num1: number, num2: number, num3?: number){
    console.log(num1 + num2 + (num3 || 0));
}
sumOfThree(10,20,30)

// function with default parameter
function sumOfThreeDefault(num1: number, num2: number, num3: number = 10){
    console.log(num1 + num2 + num3);

}
sumOfThreeDefault(10,20,40)

// function with return type
function muliply(num1:number,num2:number): number{
    return num1 * num2;
}
console.log(muliply(5,5));

// arrow function
const sayHello = (): string => {
    return "hello"
}
console.log(sayHello());

// arrow function with params
const sayHelloMsg = (name:string): string => {
    return `hello ${name}`
}
console.log(sayHelloMsg("ABCD"));

