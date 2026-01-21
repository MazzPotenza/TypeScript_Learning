"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var task21b_1 = require("./task21b");
console.log("".concat(task21b_1.firstName, " ").concat(task21b_1.lastName, " is ").concat(task21b_1.age, " years old."));
var sampleInstance = new task21b_1.SampleClass();
sampleInstance.greet();
var sampleObject = {
    id: 1,
    name: "Sample Name"
};
console.log(sampleObject);
(0, task21b_1.sampleFunction)();
console.log((0, task21b_1.add)(5, 3));
