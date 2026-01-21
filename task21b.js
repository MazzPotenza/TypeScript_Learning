"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.add = exports.SampleClass = exports.age = exports.lastName = exports.firstName = void 0;
exports.sampleFunction = sampleFunction;
exports.firstName = "Sample";
exports.lastName = "User";
exports.age = 30;
var SampleClass = /** @class */ (function () {
    function SampleClass() {
    }
    SampleClass.prototype.greet = function () {
        console.log("Hello from SampleClass!");
    };
    return SampleClass;
}());
exports.SampleClass = SampleClass;
function sampleFunction() {
    console.log("This is a sample function.");
}
// arrow function example
var add = function (a, b) {
    return a + b;
};
exports.add = add;
// multiple exports example 
// export { firstName, lastName, age, SampleClass, SampleInterface, sampleFunction, add };
