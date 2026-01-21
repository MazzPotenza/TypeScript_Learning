import { firstName, lastName, age, SampleClass, SampleInterface, sampleFunction, add } from "./task21b";

console.log(`${firstName} ${lastName} is ${age} years old.`); 

const sampleInstance = new SampleClass();
sampleInstance.greet();

const sampleObject: SampleInterface = {
    id: 1,
    name: "Sample Name"
};

console.log(sampleObject);

sampleFunction();

console.log(add(5, 3));