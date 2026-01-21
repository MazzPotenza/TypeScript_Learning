var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Basic try..catch example
function divide(a, b) {
    try {
        return a / b;
    }
    catch (error) {
        console.error("Error: ", error);
        return NaN;
    }
}
console.log(divide(10, 2));
console.log(divide(10, 0));
// Typed error handling
function parseJSON(jsonString) {
    try {
        return JSON.parse(jsonString);
    }
    catch (error) {
        if (error instanceof SyntaxError) {
            console.error("Syntax Error: Invalid JSON format.");
        }
        else {
            console.error("Unknown Error: ", error);
        }
        return null;
    }
}
console.log(parseJSON('{"name": "abcd", "age": 30}'));
console.log(parseJSON('Invalid JSON String'));
// Custom error class
var CustomError = /** @class */ (function (_super) {
    __extends(CustomError, _super);
    function CustomError(message) {
        var _this = _super.call(this, message) || this;
        _this.name = "CustomError";
        return _this;
    }
    return CustomError;
}(Error));
function riskyOperation() {
    var randomNum = Math.random();
    if (randomNum < 0.5) {
        throw new CustomError("Random number is less than 0.5");
    }
    console.log("Operation completed successfully.");
}
try {
    riskyOperation();
}
catch (error) {
    if (error instanceof CustomError) {
        console.error("Custom Error: ", error.message);
    }
    else {
        console.error("Unknown Error: ", error);
    }
}
